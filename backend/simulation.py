import random
from models import SessionLocal, SimulationHistory, Alerts
import datetime

class CopperPlantSimulation:
    def __init__(self):
        # Initial State
        self.mine_production_rate = 1000.0 # Tonnes / day
        self.average_grade = 2.5 # % copper
        self.ore_stockpile = 5000.0 # Tonnes
        self.acid_consumption_rate = 25.0 # kg / Tonne
        self.yield_percentage = 85.0 # % recovery
        
        self.copper_price_per_tonne = 8000.0 # $
        self.operating_cost_per_tonne = 4000.0 # $

        self.cathode_production = 0.0
        self.revenue = 0.0
        self.profit = 0.0

    def step(self):
        # Simulate 1 hour
        
        # Mine production (with some noise)
        actual_mine_production = self.mine_production_rate / 24 * random.uniform(0.9, 1.1)
        self.ore_stockpile += actual_mine_production
        
        # Plant processing
        processing_capacity = 1200.0 / 24 # Tonnes / hour
        processed_ore = min(processing_capacity, self.ore_stockpile)
        self.ore_stockpile -= processed_ore
        
        # Acid consumption
        actual_acid = processed_ore * self.acid_consumption_rate * random.uniform(0.95, 1.05)
        
        # Yield variation
        actual_yield = self.yield_percentage * random.uniform(0.98, 1.02)
        
        # Copper production
        copper_produced = processed_ore * (self.average_grade / 100) * (actual_yield / 100)
        
        # Economics
        revenue_hour = copper_produced * self.copper_price_per_tonne
        cost_hour = processed_ore * self.operating_cost_per_tonne / 24 # simplified cost
        profit_hour = revenue_hour - cost_hour

        # Update totals or record step
        self.cathode_production = copper_produced * 24 # Extrapolated to daily rate for KPI
        self.revenue = revenue_hour * 24
        self.profit = profit_hour * 24

        # Optimization calculations
        optimal_processing_rate = 1200.0 / 24 # Simplified: max capacity is optimal here
        optimal_profit = (optimal_processing_rate * (self.average_grade / 100) * (self.yield_percentage / 100)) * self.copper_price_per_tonne - (optimal_processing_rate * self.operating_cost_per_tonne / 24)
        
        self.current_stats = {
            "mine_production": actual_mine_production * 24,
            "average_grade": self.average_grade,
            "ore_stockpile": self.ore_stockpile,
            "acid_consumption": actual_acid / processed_ore if processed_ore > 0 else 0,
            "yield_percentage": actual_yield,
            "cathode_production": self.cathode_production,
            "revenue": self.revenue,
            "profit": self.profit,
            "optimal_processing_rate": optimal_processing_rate * 24,
            "optimal_profit": optimal_profit * 24
        }

        self.check_alerts()
        self.save_history()

        return self.current_stats

    def check_alerts(self):
        db = SessionLocal()
        alerts = []
        if self.ore_stockpile < 1000:
            alerts.append(Alerts(type="Stock faible", message="Le stock de minerai est en dessous de 1000 tonnes."))
        if self.current_stats["yield_percentage"] < 80:
            alerts.append(Alerts(type="Rendement faible", message="Le rendement de récupération a chuté sous 80%."))
        if self.current_stats["acid_consumption"] > 30:
            alerts.append(Alerts(type="Consommation d'acide excessive", message="La consommation d'acide dépasse 30 kg/T."))
        
        for alert in alerts:
            db.add(alert)
        db.commit()
        db.close()
        
        return alerts

    def save_history(self):
        db = SessionLocal()
        hist = SimulationHistory(
            mine_production=self.current_stats["mine_production"],
            average_grade=self.current_stats["average_grade"],
            ore_stockpile=self.current_stats["ore_stockpile"],
            acid_consumption=self.current_stats["acid_consumption"],
            yield_percentage=self.current_stats["yield_percentage"],
            cathode_production=self.current_stats["cathode_production"],
            revenue=self.current_stats["revenue"],
            profit=self.current_stats["profit"]
        )
        db.add(hist)
        db.commit()
        db.close()

simulation_engine = CopperPlantSimulation()
