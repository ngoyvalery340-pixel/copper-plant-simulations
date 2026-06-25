import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import type { Alert } from '../types';

interface AlertsPanelProps {
  alerts: Alert[];
}

export const AlertsPanel: React.FC<AlertsPanelProps> = ({ alerts }) => {
  if (alerts.length === 0) return null;

  return (
    <div className="alerts-container">
      {alerts.map((alert, index) => (
        <div key={index} className={`alert-toast ${alert.type === 'Stock faible' || alert.type.includes('excessive') ? 'danger' : ''}`}>
          {alert.type === 'Stock faible' || alert.type.includes('excessive') ? (
            <AlertTriangle color="var(--accent-danger)" size={24} />
          ) : (
            <Info color="var(--accent-warning)" size={24} />
          )}
          <div>
            <strong>{alert.type}</strong>
            <p style={{ fontSize: '0.875rem', marginTop: '4px', color: 'var(--text-secondary)' }}>{alert.message}</p>
            <small style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', display: 'block' }}>{alert.time}</small>
          </div>
        </div>
      ))}
    </div>
  );
};
