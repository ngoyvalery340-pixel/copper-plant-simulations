import React from 'react';

export const Simulation: React.FC = () => {
  return (
    <div className="glass-panel" style={{flex: 1}}>
      <h3 style={{marginBottom: '24px', fontSize: '1.5rem'}}>Contrôle de la Simulation</h3>
      <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>
        Ajustez les paramètres dynamiques de l'usine en temps réel (Débit de la mine, Teneur, Rendement cible).
      </p>
      
      <div style={{display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '500px'}}>
        <div>
          <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>
            Débit Extraction Minière (T/j)
          </label>
          <input type="range" min="500" max="2000" defaultValue="1000" style={{width: '100%'}} />
        </div>
        <div>
          <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>
            Teneur en cuivre cible (%)
          </label>
          <input type="range" min="1" max="5" step="0.1" defaultValue="2.5" style={{width: '100%'}} />
        </div>
        <div>
          <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>
            Capacité de traitement (T/h)
          </label>
          <input type="range" min="800" max="1500" defaultValue="1200" style={{width: '100%'}} />
        </div>
        <button className="btn btn-primary" style={{marginTop: '16px', alignSelf: 'flex-start'}}>
          Appliquer les paramètres
        </button>
      </div>
    </div>
  );
};
