import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [dots, setDots] = useState('');

  useEffect(() => {
    if (!loading) {
      setDots('');
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % 4;
      setDots('.'.repeat(i));
    }, 400);
    return () => clearInterval(id);
  }, [loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username, password);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Identifiants incorrects. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      width: '100vw',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-dark)',
      backgroundImage: `
        radial-gradient(circle at 15% 50%, rgba(59, 130, 246, 0.2), transparent 30%),
        radial-gradient(circle at 85% 30%, rgba(16, 185, 129, 0.2), transparent 30%)
      `,
    }}>
      {/* Decorative floating elements */}
      <div style={{
        position: 'absolute', width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.08), transparent)',
        top: '10%', left: '5%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: '250px', height: '250px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.08), transparent)',
        bottom: '10%', right: '5%', pointerEvents: 'none'
      }} />

      <div style={{
        background: 'rgba(30, 41, 59, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '24px',
        padding: '48px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Logo and Title */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{
            width: '72px', height: '72px', borderRadius: '20px',
            background: 'linear-gradient(135deg, #3b82f6, #10b981)',
            margin: '0 auto 20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '32px', boxShadow: '0 8px 20px rgba(59,130,246,0.4)'
          }}>
            ⚙️
          </div>
          <h1 style={{
            fontSize: '1.75rem', fontWeight: '700', margin: '0 0 8px',
            background: 'linear-gradient(135deg, #3b82f6, #10b981)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            CuivreTech
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            Système de Gestion Métallurgique
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
              Nom d'utilisateur
            </label>
            <input
              id="username-input"
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="ex: admin"
              required
              style={{
                width: '100%', padding: '12px 16px', borderRadius: '10px',
                background: 'rgba(0,0,0,0.3)', color: 'white',
                border: '1px solid rgba(255,255,255,0.15)',
                fontSize: '1rem', outline: 'none', boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
              Mot de passe
            </label>
            <input
              id="password-input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: '100%', padding: '12px 16px', borderRadius: '10px',
                background: 'rgba(0,0,0,0.3)', color: 'white',
                border: '1px solid rgba(255,255,255,0.15)',
                fontSize: '1rem', outline: 'none', boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = '#3b82f6'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            />
          </div>

          {error && (
            <div style={{
              padding: '12px 16px', borderRadius: '10px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#ef4444', fontSize: '0.875rem',
            }}>
              ⚠️ {error}
            </div>
          )}

          <button
            id="login-btn"
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '14px',
              background: loading ? 'rgba(59,130,246,0.5)' : 'linear-gradient(135deg, #3b82f6, #10b981)',
              color: 'white', border: 'none', borderRadius: '10px',
              fontSize: '1rem', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: loading ? 'none' : '0 4px 20px rgba(59,130,246,0.4)',
              marginTop: '8px',
            }}
          >
            {loading ? (
              <span style={{display: 'inline-flex', alignItems: 'center', gap: '10px'}}>
                <svg width="18" height="18" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <g fill="none" stroke="white" strokeWidth="4">
                    <circle cx="25" cy="25" r="20" strokeOpacity="0.15" />
                    <path d="M45 25a20 20 0 0 0-20-20" strokeLinecap="round">
                      <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite" />
                    </path>
                  </g>
                </svg>
                <span>Connexion en cours{dots}</span>
              </span>
            ) : '🔐 Se connecter'}
          </button>
        </form>

        <p style={{
          textAlign: 'center', marginTop: '24px', fontSize: '0.8rem',
          color: 'var(--text-secondary)',
        }}>
          Compte par défaut : <strong style={{color: '#94a3b8'}}>admin</strong> / <strong style={{color: '#94a3b8'}}>password123</strong>
        </p>
      </div>
    </div>
  );
};
