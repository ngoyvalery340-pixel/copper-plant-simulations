import React from 'react';
import { Download } from 'lucide-react';
import { BACKEND_URL } from '../config';

export const Rapports: React.FC = () => {
  const downloadExcel = (type: string) => window.open(`${BACKEND_URL}/api/reports/excel?type=${type}`, '_blank');
  const downloadPDF = (type: string) => window.open(`${BACKEND_URL}/api/reports/pdf?type=${type}`, '_blank');

  return (
    <div className="glass-panel" style={{flex: 1}}>
      <h3 style={{marginBottom: '24px', fontSize: '1.5rem'}}>Génération de Rapports</h3>
      <p style={{color: 'var(--text-secondary)', marginBottom: '32px'}}>
        Téléchargez les bilans selon la périodicité souhaitée ou générez des rapports PDF spécifiques.
      </p>
      
      <div style={{display: 'flex', gap: '24px'}}>
        <div style={{padding: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', flex: 1}}>
          <h4>Bilans Excel</h4>
          <p style={{color: 'var(--text-secondary)', margin: '12px 0', fontSize: '0.9rem'}}>
            Toutes les données brutes formatées pour analyse approfondie.
          </p>
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px'}}>
            <button className="btn btn-secondary" onClick={() => downloadExcel('daily')} style={{width: '100%', justifyContent: 'center'}}>
              <Download size={18} /> Bilan Journalier
            </button>
            <button className="btn btn-secondary" onClick={() => downloadExcel('weekly')} style={{width: '100%', justifyContent: 'center'}}>
              <Download size={18} /> Bilan Hebdomadaire
            </button>
            <button className="btn btn-secondary" onClick={() => downloadExcel('monthly')} style={{width: '100%', justifyContent: 'center'}}>
              <Download size={18} /> Bilan Mensuel
            </button>
          </div>
        </div>
        
        <div style={{padding: '24px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', flex: 1}}>
          <h4>Rapports PDF</h4>
          <p style={{color: 'var(--text-secondary)', margin: '12px 0', fontSize: '0.9rem'}}>
            Documents prêts à imprimer (Technique ou Financier).
          </p>
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px'}}>
            <button className="btn btn-primary" onClick={() => downloadPDF('production')} style={{width: '100%', justifyContent: 'center'}}>
              <Download size={18} /> Rapport de Production
            </button>
            <button className="btn btn-primary" onClick={() => downloadPDF('financier')} style={{width: '100%', justifyContent: 'center', background: 'var(--accent-secondary)'}}>
              <Download size={18} /> Rapport Financier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
