import React from 'react';

export const Parametres: React.FC = () => {
  return (
    <div className="glass-panel" style={{flex: 1}}>
      <h3 style={{marginBottom: '24px', fontSize: '1.5rem'}}>Paramètres du Système</h3>
      <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>
        Configuration des alertes et de la connexion base de données.
      </p>
      
      <div style={{display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '500px'}}>
        <div>
          <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>
            Seuil d'alerte: Stock faible (Tonnes)
          </label>
          <input type="number" defaultValue={1000} style={{width: '100%', padding: '8px', borderRadius: '4px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-color)'}} />
        </div>
        <div>
          <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>
            Seuil d'alerte: Rendement minimum (%)
          </label>
          <input type="number" defaultValue={80} style={{width: '100%', padding: '8px', borderRadius: '4px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-color)'}} />
        </div>
        <div>
          <label style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>
            Seuil d'alerte: Acide excessif (kg/T)
          </label>
          <input type="number" defaultValue={30} style={{width: '100%', padding: '8px', borderRadius: '4px', background: 'rgba(0,0,0,0.2)', color: 'white', border: '1px solid var(--border-color)'}} />
        </div>
        <button className="btn btn-primary" style={{marginTop: '16px', alignSelf: 'flex-start'}}>
          Sauvegarder les préférences
        </button>
      </div>
    </div>
  );
};
