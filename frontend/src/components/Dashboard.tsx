import React, { useEffect, useState } from 'react';
import type { KPI, HistoryData, Alert } from '../types';
import { AlertsPanel } from './AlertsPanel';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import axios from 'axios';
import { BACKEND_URL, WS_URL } from '../config';

export const Dashboard: React.FC = () => {
  const [kpi, setKpi] = useState<KPI | null>(null);
  const [history, setHistory] = useState<HistoryData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    // Initial fetch
    axios.get(`${BACKEND_URL}/api/history?limit=24`).then(res => setHistory(res.data));
    axios.get(`${BACKEND_URL}/api/kpi`).then(res => setKpi(res.data));

    // WebSocket connection
    const ws = new WebSocket(WS_URL);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setKpi(data.kpi);
      setAlerts(data.alerts);
      setHistory(prev => {
        const newHistory = [...prev, {
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
          mine_production: data.kpi.mine_production,
          ore_stockpile: data.kpi.ore_stockpile,
          acid_consumption: data.kpi.acid_consumption,
          cathode_production: data.kpi.cathode_production,
          profit: data.kpi.profit
        }];
        if (newHistory.length > 24) newHistory.shift();
        return newHistory;
      });
    };

    return () => ws.close();
  }, []);

  if (!kpi) return <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'white'}}>Chargement de la simulation...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <AlertsPanel alerts={alerts} />
      
      {/* KPI Section */}
      <div className="kpi-grid">
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Production Mine</span>
          <span className="kpi-value">{kpi.mine_production.toFixed(0)} <span style={{fontSize: '1rem'}}>T/j</span></span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Teneur Moyenne</span>
          <span className="kpi-value">{kpi.average_grade.toFixed(2)} <span style={{fontSize: '1rem'}}>%</span></span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Stock Minerai</span>
          <span className="kpi-value">{kpi.ore_stockpile.toFixed(0)} <span style={{fontSize: '1rem'}}>T</span></span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Conso. Acide</span>
          <span className="kpi-value">{kpi.acid_consumption.toFixed(1)} <span style={{fontSize: '1rem'}}>kg/T</span></span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Rendement</span>
          <span className="kpi-value">{kpi.yield_percentage.toFixed(1)} <span style={{fontSize: '1rem'}}>%</span></span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Production Cathode</span>
          <span className="kpi-value" style={{color: 'var(--accent-secondary)'}}>{kpi.cathode_production.toFixed(1)} <span style={{fontSize: '1rem'}}>T/j</span></span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Revenus</span>
          <span className="kpi-value">{kpi.revenue.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}</span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Profit / Profit Optimal</span>
          <span className="kpi-value" style={{color: kpi.profit > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)'}}>
            {kpi.profit.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}
            <span style={{fontSize: '1rem', color: 'var(--text-secondary)', display: 'block'}}>
              Max: {kpi.optimal_profit.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}
            </span>
          </span>
        </div>
        <div className="glass-panel kpi-card">
          <span className="kpi-title">Débit Opt. Traitement</span>
          <span className="kpi-value">{kpi.optimal_processing_rate.toFixed(0)} <span style={{fontSize: '1rem'}}>T/j</span></span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        <div className="glass-panel chart-card">
          <h3>Graphique 1 : Production minière vs temps</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMine" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip contentStyle={{backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', color: 'white'}} />
                <Area type="monotone" dataKey="mine_production" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorMine)" name="Production (T)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel chart-card">
          <h3>Graphique 2 : Stockpile vs temps</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip contentStyle={{backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', color: 'white'}} />
                <Area type="monotone" dataKey="ore_stockpile" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorStock)" name="Stockpile (T)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel chart-card">
          <h3>Graphique 3 : Consommation d'acide vs temps</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip contentStyle={{backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', color: 'white'}} />
                <Line type="monotone" dataKey="acid_consumption" stroke="#f59e0b" strokeWidth={3} dot={false} name="Acide (kg/T)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel chart-card">
          <h3>Graphique 4 : Production cathodique vs temps</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCathode" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-secondary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-secondary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip contentStyle={{backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', color: 'white'}} />
                <Area type="monotone" dataKey="cathode_production" stroke="var(--accent-secondary)" fillOpacity={1} fill="url(#colorCathode)" name="Cathodes (T)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="glass-panel chart-card" style={{gridColumn: '1 / -1'}}>
          <h3>Graphique 5 : Profit vs temps</h3>
          <div className="chart-container" style={{height: '300px'}}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip contentStyle={{backgroundColor: 'var(--bg-dark)', borderColor: 'var(--border-color)', color: 'white'}} />
                <Area type="monotone" dataKey="profit" stroke="var(--accent-secondary)" fillOpacity={1} fill="url(#colorProfit)" name="Profit ($)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};
