export interface KPI {
  mine_production: number;
  average_grade: number;
  ore_stockpile: number;
  acid_consumption: number;
  yield_percentage: number;
  cathode_production: number;
  revenue: number;
  profit: number;
  optimal_processing_rate: number;
  optimal_profit: number;
}

export interface Alert {
  type: string;
  message: string;
  time: string;
}

export interface HistoryData {
  time: string;
  mine_production: number;
  ore_stockpile: number;
  acid_consumption: number;
  cathode_production: number;
  profit: number;
}
