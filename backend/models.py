from sqlalchemy import Column, Integer, Float, DateTime, String, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import datetime

Base = declarative_base()

class SimulationHistory(Base):
    __tablename__ = "simulation_history"
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    mine_production = Column(Float)
    average_grade = Column(Float)
    ore_stockpile = Column(Float)
    acid_consumption = Column(Float)
    yield_percentage = Column(Float)
    cathode_production = Column(Float)
    revenue = Column(Float)
    profit = Column(Float)

class Alerts(Base):
    __tablename__ = "alerts"
    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    type = Column(String)
    message = Column(String)
    is_active = Column(Integer, default=1)

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="admin")

engine = create_engine("sqlite:///./copper_plant.db", connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

# Create default admin user if not exists
def init_db():
    db = SessionLocal()
    if not db.query(User).filter(User.username == "admin").first():
        from passlib.context import CryptContext
        # use sha256_crypt to avoid bcrypt binary wheel issues in some environments
        pwd_context = CryptContext(schemes=["sha256_crypt"], deprecated="auto")
        hashed_password = pwd_context.hash("password123")
        admin_user = User(username="admin", hashed_password=hashed_password, role="admin")
        db.add(admin_user)
        db.commit()
    db.close()

init_db()
