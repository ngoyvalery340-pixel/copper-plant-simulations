import React, { useEffect, useState } from 'react';
import axios from 'axios';
import type { HistoryData } from '../types';
import { BACKEND_URL } from '../config';

export const Historique: React.FC = () => {
  const [history, setHistory] = useState<HistoryData[]>([]);

  useEffect(() => {
    axios.get(`${BACKEND_URL}/api/history?limit=100`).then(res => setHistory(res.data));
  }, []);

  return (
    <div className="glass-panel" style={{flex: 1, overflowY: 'auto'}}>
      <h3 style={{marginBottom: '24px', fontSize: '1.5rem'}}>Historique des Opérations</h3>
      <table style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse'}}>
        <thead>
          <tr style={{borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)'}}>
            <th style={{padding: '12px'}}>Heure</th>
            <th style={{padding: '12px'}}>Mine (T)</th>
            <th style={{padding: '12px'}}>Stockpile (T)</th>
            <th style={{padding: '12px'}}>Acide (kg/T)</th>
            <th style={{padding: '12px'}}>Cathode (T)</th>
            <th style={{padding: '12px'}}>Profit ($)</th>
          </tr>
        </thead>
        <tbody>
          {history.map((row, idx) => (
            <tr key={idx} style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
              <td style={{padding: '12px'}}>{row.time}</td>
              <td style={{padding: '12px'}}>{row.mine_production.toFixed(1)}</td>
              <td style={{padding: '12px'}}>{row.ore_stockpile.toFixed(1)}</td>
              <td style={{padding: '12px'}}>{row.acid_consumption.toFixed(2)}</td>
              <td style={{padding: '12px'}}>{row.cathode_production.toFixed(2)}</td>
              <td style={{padding: '12px', color: row.profit > 0 ? 'var(--accent-secondary)' : 'var(--accent-danger)'}}>
                {row.profit.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
