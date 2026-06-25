import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Simulation } from './pages/Simulation';
import { Historique } from './pages/Historique';
import { Rapports } from './pages/Rapports';
import { Parametres } from './pages/Parametres';
import { Login } from './pages/Login';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={
              <div className="app-container">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <Dashboard />
                </main>
              </div>
            } />
            <Route path="/simulation" element={
              <div className="app-container">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <Simulation />
                </main>
              </div>
            } />
            <Route path="/historique" element={
              <div className="app-container">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <Historique />
                </main>
              </div>
            } />
            <Route path="/rapports" element={
              <div className="app-container">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <Rapports />
                </main>
              </div>
            } />
            <Route path="/parametres" element={
              <div className="app-container">
                <Sidebar />
                <main className="main-content">
                  <Header />
                  <Parametres />
                </main>
              </div>
            } />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
