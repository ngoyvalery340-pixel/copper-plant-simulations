import React from 'react';
import { Download } from 'lucide-react';
import { BACKEND_URL } from '../config';

export const Header: React.FC = () => {
  const downloadExcel = async () => {
    window.open(`${BACKEND_URL}/api/reports/excel`, '_blank');
  };

  const downloadPDF = async () => {
    window.open(`${BACKEND_URL}/api/reports/pdf`, '_blank');
  };

  return (
    <header className="header">
      <h2>Tableau de Bord de Production</h2>
      <div className="actions">
        <button className="btn btn-secondary" onClick={downloadExcel}>
          <Download size={18} />
          Bilan Excel
        </button>
        <button className="btn btn-primary" onClick={downloadPDF}>
          <Download size={18} />
          Rapport PDF
        </button>
      </div>
    </header>
  );
};
