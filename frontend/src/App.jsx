import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Users, AlertTriangle, Settings } from 'lucide-react';
import Dashboard from './components/Dashboard';
import DemandForecastView from './components/DemandForecastView';
import AllocationOptimizerView from './components/AllocationOptimizerView';
import AnomalyDetectionView from './components/AnomalyDetectionView';
import SettingsView from './components/SettingsView';
import WorkerAlertsView from './components/WorkerAlertsView';
import ContractorPortal from './components/ContractorPortal';
import WorkerPortal from './components/WorkerPortal';
import { Bell, Briefcase, User } from 'lucide-react';

function AppContent() {
  const location = useLocation();
  const path = location.pathname;

  if (path.startsWith('/worker')) {
      return <Routes><Route path="/worker" element={<WorkerPortal />} /></Routes>;
  }
  if (path.startsWith('/contractor')) {
      return <Routes><Route path="/contractor" element={<ContractorPortal />} /></Routes>;
  }

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h1>
          <span style={{ color: 'var(--primary)' }}>MGNREGA</span> Intelligence
        </h1>
        <nav className="nav-links">
          <Link to="/" className={`nav-item ${path === '/' ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            Overview
          </Link>
          <Link to="/forecast" className={`nav-item ${path === '/forecast' ? 'active' : ''}`}>
            <TrendingUp size={20} />
            Demand Forecast
          </Link>
          <Link to="/allocation" className={`nav-item ${path === '/allocation' ? 'active' : ''}`}>
            <Users size={20} />
            Allocation Optimizer
          </Link>
          <Link to="/anomalies" className={`nav-item ${path === '/anomalies' ? 'active' : ''}`}>
            <AlertTriangle size={20} />
            Anomaly Detection
          </Link>
          <Link to="/alerts" className={`nav-item ${path === '/alerts' ? 'active' : ''}`}>
            <Bell size={20} />
            Worker Alerts
          </Link>
          <Link to="/settings" className={`nav-item ${path === '/settings' ? 'active' : ''}`}>
            <Settings size={20} />
            Settings
          </Link>

          <div style={{ marginTop: '2rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)'}}></div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', paddingLeft: '1rem', margin: '0 0 10px 0', fontWeight: 'bold' }}>Integration Links</p>
          <Link to="/contractor" className="nav-item">
            <Briefcase size={20} />
            Contractor Portal
          </Link>
          <Link to="/worker" className="nav-item">
            <User size={20} />
            Worker Portal
          </Link>
        </nav>
      </aside>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/forecast" element={<DemandForecastView />} />
          <Route path="/allocation" element={<AllocationOptimizerView />} />
          <Route path="/anomalies" element={<AnomalyDetectionView />} />
          <Route path="/alerts" element={<WorkerAlertsView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
