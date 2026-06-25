from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends, HTTPException, status
import logging
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
import asyncio
from simulation import simulation_engine
from models import SessionLocal, SimulationHistory, Alerts, User
from security import verify_password, create_access_token, get_current_user, get_db, ACCESS_TOKEN_EXPIRE_MINUTES
from datetime import timedelta
import pandas as pd
from fastapi.responses import FileResponse
import os
import json

app = FastAPI(title="Copper Plant Simulation API")

# basic logging to stdout for debugging
logging.basicConfig(level=logging.INFO)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    logging.info(f"/api/login called for username={form_data.username}")
    user = db.query(User).filter(User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username, "role": user.role}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer", "role": user.role}

@app.get("/api/kpi")
def get_kpi(current_user: User = Depends(get_current_user)):
    return simulation_engine.current_stats if hasattr(simulation_engine, 'current_stats') else simulation_engine.step()

@app.get("/api/history")
def get_history(limit: int = 50, current_user: User = Depends(get_current_user)):
    db = SessionLocal()
    history = db.query(SimulationHistory).order_by(SimulationHistory.id.desc()).limit(limit).all()
    db.close()
    return list(reversed([{
        "time": h.timestamp.strftime("%H:%M:%S"),
        "mine_production": h.mine_production,
        "ore_stockpile": h.ore_stockpile,
        "acid_consumption": h.acid_consumption,
        "cathode_production": h.cathode_production,
        "profit": h.profit
    } for h in history]))

@app.get("/api/alerts")
def get_alerts(current_user: User = Depends(get_current_user)):
    db = SessionLocal()
    alerts = db.query(Alerts).order_by(Alerts.id.desc()).limit(10).all()
    db.close()
    return [{"type": a.type, "message": a.message, "time": a.timestamp.strftime("%H:%M:%S")} for a in alerts]

@app.websocket("/ws/live")
async def websocket_endpoint(websocket: WebSocket):
    # WS without auth for simplicity in MVP, or we can read query param if needed
    await websocket.accept()
    try:
        while True:
            stats = simulation_engine.step()
            db = SessionLocal()
            alerts = db.query(Alerts).order_by(Alerts.id.desc()).limit(3).all()
            db.close()
            
            data = {
                "kpi": stats,
                "alerts": [{"type": a.type, "message": a.message, "time": a.timestamp.strftime("%H:%M")} for a in alerts]
            }
            await websocket.send_text(json.dumps(data))
            await asyncio.sleep(2) # Simulate an hour every 2 seconds
    except WebSocketDisconnect:
        print("Client disconnected")

@app.get("/api/reports/excel")
def generate_excel(type: str = "daily", current_user: User = Depends(get_current_user)):
    db = SessionLocal()
    limit = 24 if type == "daily" else (24*7 if type == "weekly" else 24*30)
    history = db.query(SimulationHistory).order_by(SimulationHistory.id.desc()).limit(limit).all()
    history.reverse()
    db.close()
    
    data = [{
        "Date": h.timestamp.strftime("%Y-%m-%d %H:%M:%S"),
        "Production Mine (T/j)": h.mine_production,
        "Stock Minerai (T)": h.ore_stockpile,
        "Consommation Acide (kg/T)": h.acid_consumption,
        "Production Cathode (T/j)": h.cathode_production,
        "Revenu ($)": h.revenue,
        "Profit ($)": h.profit
    } for h in history]
    
    df = pd.DataFrame(data)
    filepath = f"Bilan_{type}.xlsx"
    df.to_excel(filepath, index=False)
    return FileResponse(filepath, filename=filepath, media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')

@app.get("/api/reports/pdf")
def generate_pdf(type: str = "production", current_user: User = Depends(get_current_user)):
    from fpdf import FPDF
    filepath = f"Rapport_{type}.pdf"
    
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Helvetica", size=15)
    
    title = "Rapport Financier" if type == "financier" else "Rapport de Production"
    pdf.cell(200, 10, txt=f"{title} - Usine Metallurgique", ln=1, align='C')
    pdf.ln(10)
    
    pdf.set_font("Helvetica", size=12)
    db = SessionLocal()
    latest = db.query(SimulationHistory).order_by(SimulationHistory.id.desc()).first()
    db.close()
    
    if latest:
        pdf.cell(200, 10, txt=f"Date du rapport: {latest.timestamp.strftime('%Y-%m-%d %H:%M:%S')}", ln=1)
        if type == "financier":
            pdf.cell(200, 10, txt=f"Revenus générés: {latest.revenue:.2f} $", ln=1)
            pdf.cell(200, 10, txt=f"Profit Net: {latest.profit:.2f} $", ln=1)
        else:
            pdf.cell(200, 10, txt=f"Production Mine: {latest.mine_production:.2f} T/j", ln=1)
            pdf.cell(200, 10, txt=f"Stock Minerai: {latest.ore_stockpile:.2f} T", ln=1)
            pdf.cell(200, 10, txt=f"Consommation Acide: {latest.acid_consumption:.2f} kg/T", ln=1)
            pdf.cell(200, 10, txt=f"Production Cathode (EW): {latest.cathode_production:.2f} T/j", ln=1)
        
    pdf.output(filepath)
    return FileResponse(filepath, filename=filepath, media_type='application/pdf')

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=False)
