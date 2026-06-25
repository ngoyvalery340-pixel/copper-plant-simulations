import React from 'react';
import { LayoutDashboard, Settings, FileText, Database, Activity, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { logout, user, role } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <h1>CuivreTech</h1>
      <nav style={{ flex: 1 }}>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} end>
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/simulation" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <Activity size={20} />
              Simulation
            </NavLink>
          </li>
          <li>
            <NavLink to="/historique" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <Database size={20} />
              Historique
            </NavLink>
          </li>
          <li>
            <NavLink to="/rapports" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <FileText size={20} />
              Rapports
            </NavLink>
          </li>
          <li>
            <NavLink to="/parametres" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <Settings size={20} />
              Paramètres
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* User info and logout */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', marginTop: '20px' }}>
        <div style={{ marginBottom: '16px' }}>
          <p style={{ color: 'var(--text-primary)', fontWeight: '600', margin: 0, fontSize: '0.9rem' }}>{user}</p>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0', fontSize: '0.75rem', textTransform: 'capitalize' }}>{role}</p>
        </div>
        <button
          onClick={handleLogout}
          className="nav-link"
          style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-danger)' }}
        >
          <LogOut size={18} />
          Se déconnecter
        </button>
      </div>
    </aside>
  );
};
