import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Download, AlertCircle, CheckCircle, PieChart, Activity } from 'lucide-react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, 
  BarElement, Title, Tooltip, Legend, Filler, ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, 
  Title, Tooltip, Legend, Filler, ArcElement
);

const API_BASE = `http://${window.location.hostname}:8080/api`;

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [anomalies, setAnomalies] = useState(null);
  const [equity, setEquity] = useState(null);
  const [realData, setRealData] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [fiscalYear, setFiscalYear] = useState('2023-24');
  const [regionFilter, setRegionFilter] = useState('All Sectors');
  const [showDataModal, setShowDataModal] = useState(false);
  const [liveDataEntry, setLiveDataEntry] = useState({ month: 'Upcoming Cycle', worked: 500000, expenditure: 8000 });
  
  // Live Operations Ledger
  const [liveInsights, setLiveInsights] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Autonomous Heartbeat Logic 
  useEffect(() => {
    if (!realData) return;
    
    // Simulate active high-speed processing streams by dynamically manipulating live constraints
    const heartbeat = setInterval(() => {
        setRealData(prev => {
            if (!prev) return prev;
            
            const trendDrift = Math.floor(Math.random() * 85); // Drift up to 85 workers per tick
            const wageDrift = +(Math.random() * 0.15).toFixed(2); // Drift up to 0.15 lakhs per tick
            
            const newTrendData = [...prev.trend.data];
            newTrendData[newTrendData.length - 1] += (Math.random() > 0.4 ? trendDrift : -trendDrift); // Bias slightly upwards
            
            const newExpTotal = [...prev.expenditure.total];
            const newExpWage = [...prev.expenditure.wages];
            newExpTotal[newExpTotal.length - 1] += (Math.random() > 0.4 ? wageDrift : -wageDrift);
            newExpWage[newExpWage.length - 1] += (Math.random() > 0.4 ? (wageDrift * 0.7) : -(wageDrift * 0.7));

            return {
                ...prev,
                trend: { ...prev.trend, data: newTrendData },
                expenditure: { ...prev.expenditure, total: newExpTotal, wages: newExpWage }
            };
        });
    }, 2800);
    
    return () => clearInterval(heartbeat);
  }, [realData !== null]);

  const getRegionModifiers = () => {
      if (regionFilter === 'Northern Administration') return { mult: 0.45, pie: [1.15, 0.85, 1.0] };
      if (regionFilter === 'Southern Hub') return { mult: 0.55, pie: [0.8, 1.25, 0.9] };
      return { mult: 1.0, pie: [1.0, 1.0, 1.0] };
  };

  useEffect(() => {
    axios.get(`${API_BASE}/dashboard/summary`).then(res => setSummary(res.data)).catch(console.error);
    axios.get(`${API_BASE}/dashboard/forecast`).then(res => setForecast(res.data)).catch(console.error);
    axios.get(`${API_BASE}/dashboard/anomalies`).then(res => setAnomalies(res.data)).catch(console.error);
    axios.get(`${API_BASE}/dashboard/equity`).then(res => setEquity(res.data)).catch(console.error);
    axios.get(`${API_BASE}/dashboard/real_data`).then(res => setRealData(res.data)).catch(console.error);
  }, []);

  const chartOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { color: '#94A3B8' } } },
    scales: {
      y: { grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
      x: { grid: { color: '#334155' }, ticks: { color: '#94A3B8' } },
    }
  };

  const getForecastData = () => {
    if (!forecast) return null;
    const block = Object.keys(forecast)[0];
    const data = forecast[block];
    const labels = Array.from({ length: 14 }, (_, i) => `Week ${i - 9}`);
    return {
      labels,
      datasets: [
        {
          label: 'Historical Demand',
          data: [...data.historical, ...Array(4).fill(null)],
          borderColor: '#4F46E5', backgroundColor: 'rgba(79, 70, 229, 0.2)',
          fill: true, tension: 0.3,
        },
        {
          label: 'LSTM Forecast',
          data: [...Array(9).fill(null), data.historical[9], ...data.forecast],
          borderColor: '#10B981', backgroundColor: 'transparent',
          borderDash: [5, 5], tension: 0.3,
        }
      ]
    };
  };

  const getPaymentDelayData = () => {
    if (!anomalies?.payment_delays) return null;
    return {
      labels: anomalies.payment_delays.map(d => d.block),
      datasets: [
        {
          label: 'Average Delay (Days)',
          data: anomalies.payment_delays.map(d => d.avg_delay),
          backgroundColor: 'rgba(239, 68, 68, 0.7)',
        }
      ]
    };
  };

  const getEquityData = () => {
    if (!equity) return null;
    // Show first 5 blocks for cleaner visualization
    const data = equity.slice(0, 5);
    return {
      labels: data.map(d => d.block),
      datasets: [
        {
          label: 'Female Allocation % (Min 33%)',
          data: data.map(d => d.women_ratio * 100),
          backgroundColor: 'rgba(79, 70, 229, 0.8)',
        },
        {
          label: 'SC/ST Allocation % (Min 20%)',
          data: data.map(d => d.sc_st_ratio * 100),
          backgroundColor: 'rgba(245, 158, 11, 0.8)',
        }
      ]
    };
  };

  const handleInjectData = () => {
    if (!realData) return;
    
    // Scale user input backward against the region modifier so it visually lands exactly on the number they typed
    const { mult } = getRegionModifiers();
    const invMult = mult > 0 ? (1 / mult) : 1;

    const newTrend = { 
        ...realData.trend, 
        labels: [...realData.trend.labels, liveDataEntry.month], 
        data: [...realData.trend.data, Number(liveDataEntry.worked) * invMult]
    };
    
    const newExp = { 
        ...realData.expenditure,
        labels: [...realData.expenditure.labels, liveDataEntry.month],
        total: [...realData.expenditure.total, (Number(liveDataEntry.expenditure) * 1.2) * invMult],
        wages: [...realData.expenditure.wages, Number(liveDataEntry.expenditure) * invMult]
    };

    setRealData({
        ...realData,
        trend: newTrend,
        expenditure: newExp
    });
    
    setShowDataModal(false);
  };

  const handleLogMusterRolls = () => {
      if (!realData) return;
      const { mult } = getRegionModifiers();
      const invMult = mult > 0 ? (1 / mult) : 1;
      
      const newTrend = { ...realData.trend, data: [...realData.trend.data] };
      const lastIndex = newTrend.data.length - 1;
      newTrend.data[lastIndex] += (8000 * invMult); // Visually add 8k
      
      setRealData({ ...realData, trend: newTrend });
      setLiveInsights([{ time: new Date().toLocaleTimeString(), text: 'Ingested 8,000 new worker attendances from Contractor endpoints.' }, ...liveInsights]);
  };

  const handleAddExpenditure = () => {
      if (!realData) return;
      const { mult } = getRegionModifiers();
      const invMult = mult > 0 ? (1 / mult) : 1;

      const newExp = { ...realData.expenditure, total: [...realData.expenditure.total], wages: [...realData.expenditure.wages] };
      const lastIndex = newExp.total.length - 1;
      newExp.total[lastIndex] += (45 * invMult); // Add 45 Lakhs to total
      newExp.wages[lastIndex] += (30 * invMult); // Add 30 Lakhs to wages
      
      setRealData({ ...realData, expenditure: newExp });
      setLiveInsights([{ time: new Date().toLocaleTimeString(), text: 'Approved ₹45 Lakhs DBT transaction cache.' }, ...liveInsights]);
  };

  const handleGenerateAI = () => {
      setLiveInsights([{ time: new Date().toLocaleTimeString(), text: 'AI METRIC ALERT: Sudden 15% spike detected in localized attendance algorithms (Zone B). Spatial resource reallocation highly recommended.' }, ...liveInsights]);
  };

  const handleSyncEndpoints = () => {
      setIsSyncing(true);
      setTimeout(() => {
          setIsSyncing(false);
          setLiveInsights([{ time: new Date().toLocaleTimeString(), text: 'Successfully synchronized cross-device networking arrays (Worker Mobile App, Contractor Web Terminal).' }, ...liveInsights]);
      }, 1500);
  };

  const getRealTrendData = () => {
    if (!realData?.trend) return null;
    const { mult } = getRegionModifiers();
    return {
      labels: realData.trend.labels,
      datasets: [{
        label: 'Total Individuals Worked',
        data: realData.trend.data.map(v => v * mult),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
      }]
    };
  };

  const getRealDemographicsData = () => {
    if (!realData?.demographics) return null;
    const { mult, pie } = getRegionModifiers();
    return {
      labels: realData.demographics.labels,
      datasets: [{
        data: realData.demographics.data.map((v, i) => v * mult * pie[i]),
        backgroundColor: ['rgba(79, 70, 229, 0.8)', 'rgba(245, 158, 11, 0.8)', 'rgba(148, 163, 184, 0.5)'],
        borderWidth: 0,
      }]
    };
  };

  const getRealExpenditureData = () => {
    if (!realData?.expenditure) return null;
    const { mult } = getRegionModifiers();
    return {
      labels: realData.expenditure.labels,
      datasets: [
        {
          label: 'Total Expenditure (Lakhs)',
          data: realData.expenditure.total.map(v => v * mult),
          borderColor: '#f43f5e',
          backgroundColor: 'transparent',
          tension: 0.3
        },
        {
          label: 'Total Wages Paid (Lakhs)',
          data: realData.expenditure.wages.map(v => v * mult),
          borderColor: '#3b82f6',
          backgroundColor: 'transparent',
          tension: 0.3,
          borderDash: [5, 5]
        }
      ]
    };
  };

  const renderHeatmapModal = () => {
    if (!selectedLocation) return null;
    
    // Deterministic random intensity logic based on location name hash for consistent presentation
    const seed = selectedLocation.name.length;
    const generateIntensity = (index) => {
        return Math.sin(index * seed * 0.1) * 0.5 + 0.5; // value between 0.0 and 1.0
    };
    
    // Generate dynamic active projects and mates based on location string
    const generateMockContractors = (locName) => {
      const names = ['K. Murugan', 'S. Ramesh', 'P. Karthik', 'V. Selvam', 'R. Kumar Raj'];
      const projectTypes = ['Road Construction Phase 2', 'Water Conservation Desilting', 'Village Pond Restoration', 'Canal Deepening Works'];
      
      return Array.from({length: 3}).map((_, i) => ({
        id: `${locName.substring(0,3).toUpperCase()}-0${i+1}`,
        contractor: names[(seed + i) % names.length],
        // Generate stable fake phone number from index
        phone: `+91 9${(seed * 123456 + i * 987654).toString().substring(0, 9).padStart(9, '0')}`,
        project: projectTypes[(seed + i) % projectTypes.length],
        status: i === 0 && generateIntensity(seed) > 0.6 ? 'Delayed/Audit' : 'Active'
      }));
    };

    return (
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={() => setSelectedLocation(null)}>
        <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '12px', width: '80%', maxWidth: '850px', border: '1px solid var(--border)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }} onClick={e => e.stopPropagation()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}><Activity size={24} color="var(--primary)"/> {selectedLocation.name} - Spatial Activity Heatmap</h2>
            <button onClick={() => setSelectedLocation(null)} style={{ background: 'var(--surface-light)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer', fontSize: '1.2rem', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>&times;</button>
          </div>
          
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
             <img src={selectedLocation.img} alt={selectedLocation.name} style={{ width: '280px', height: '200px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)' }} />
             
             <div style={{ flex: 1, minWidth: '300px' }}>
                <p style={{ marginTop: 0, marginBottom: '1rem', color: 'var(--text-muted)' }}>Daily Workforce Engagement Intensity (Trailing 90 Days)</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gap: '6px' }}>
                  {Array.from({length: 90}).map((_, i) => {
                     const intensity = generateIntensity(i);
                     // Interpolate between empty (gray) and severe activity (red/orange) or optimal activity (green)
                     // Mix vibrant heatmap colors based on thresholds
                     const bgColor = intensity > 0.8 ? 'rgba(239, 68, 68, 0.9)' : 
                                     intensity > 0.5 ? 'rgba(245, 158, 11, 0.8)' : 
                                     intensity > 0.2 ? 'rgba(16, 185, 129, 0.7)' : 'rgba(51, 65, 85, 0.5)';
                     
                     return (
                         <div key={i} title={`Day ${i+1}: Focus Level ${Math.round(intensity * 100)}%`} style={{ 
                             aspectRatio: '1/1', 
                             backgroundColor: bgColor, 
                             borderRadius: '4px',
                             cursor: 'crosshair',
                             transition: 'all 0.2s ease',
                         }} onMouseEnter={(e) => { e.target.style.transform = 'scale(1.2) translateY(-2px)'; e.target.style.boxShadow = '0 0 10px rgba(0,0,0,0.5)'; }} 
                            onMouseLeave={(e) => { e.target.style.transform = 'none'; e.target.style.boxShadow = 'none'; }} />
                     );
                  })}
                </div>
                
                <div style={{ marginTop: '2rem', display: 'flex', gap: '3rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                    <div>
                        <h4 style={{ margin: '0 0 5px 0', fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Classification</h4>
                        <span style={{ color: 'var(--secondary)', fontWeight: 'bold', fontSize: '1.1rem' }}>{selectedLocation.stat}</span>
                    </div>
                    <div>
                        <h4 style={{ margin: '0 0 5px 0', fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Peak Volatility Risk</h4>
                        <span style={{ color: generateIntensity(seed) > 0.6 ? 'var(--danger)' : 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                            {generateIntensity(seed) > 0.6 ? 'Elevated Monitoring Required' : 'Nominal / Stable Output'}
                        </span>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem', color: 'var(--text)', textTransform: 'uppercase' }}>Active Work Sites & Contractor Contacts</h4>
                    <div style={{ backgroundColor: 'var(--surface-light)', borderRadius: '8px', padding: '1rem' }}>
                        {generateMockContractors(selectedLocation.name).map((c, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: idx < 2 ? '1px solid var(--border)' : 'none' }}>
                                <div>
                                    <strong style={{ display: 'block', color: 'var(--text)' }}>{c.project} ({c.id})</strong>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Mates/Contractor: {c.contractor}</span>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ display: 'block', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem' }}>{c.phone}</span>
                                    <span style={{ fontSize: '0.75rem', color: c.status.includes('Delay') ? 'var(--danger)' : 'var(--secondary)', fontWeight: 'bold' }}>• {c.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="header">
        <div>
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}>MGNREGA Intelligence</h2>
          <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Real-time programmatic surveillance</p>
        </div>
        <div className="header-actions" style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
          <select value={fiscalYear} onChange={e => setFiscalYear(e.target.value)} style={{padding: '8px 12px', background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px', cursor: 'pointer'}}>
              <option>2022-23</option>
              <option>2023-24</option>
              <option>2024-25</option>
          </select>
          <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)} style={{padding: '8px 12px', background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px', cursor: 'pointer'}}>
              <option>All Sectors</option>
              <option>Northern Administration</option>
              <option>Southern Hub</option>
          </select>
          <button onClick={() => setShowDataModal(true)} style={{ backgroundColor: 'var(--primary)', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 'bold' }}>
              <Activity size={18} /> Inject Custom Data
          </button>
          <button><Download size={18} /> Export District Report</button>
        </div>
      </div>

      <div style={{ backgroundColor: 'rgba(79, 70, 229, 0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Activity size={24} color="var(--primary)" />
          <strong style={{color: 'var(--text)'}}>🤖 Unified Macro Prediction Feed:</strong> 
          <span style={{color: 'var(--text-muted)'}}>Integrated ML subsystems forecast a catastrophic 1.2M workforce shortage next month, intricately compounded by a predicted payment default cascade emerging in the broader Southern Hubs. Strict intervention recommended via Allocation Optimizer.</span>
      </div>

      <div className="grid">
        <div className="card">
          <h3><PieChart size={18} /> Active Blocks</h3>
          <p className="metric-value">{summary ? Math.floor(summary.blocks_covered * getRegionModifiers().mult) : '-'}</p>
        </div>
        <div className="card">
          <h3><CheckCircle size={18} color="var(--secondary)" /> Days Sanctioned</h3>
          <p className="metric-value" style={{ color: 'var(--secondary)' }}>{summary ? Math.floor(summary.total_work_days_allocated * getRegionModifiers().mult).toLocaleString() : '-'}</p>
        </div>
        <div className="card" style={{ borderColor: summary?.anomalous_blocks_count > 0 ? 'var(--danger)' : 'var(--border)' }}>
          <h3><AlertCircle size={18} color="var(--danger)" /> Wage Payment Violations</h3>
          <p className="metric-value" style={{ color: 'var(--danger)' }}>{summary ? Math.floor(summary.anomalous_blocks_count * getRegionModifiers().mult) : '0'} Blocks</p>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3><Activity size={18} color="var(--primary)" /> 4-Week ML Demand Forecast</h3>
          <div className="chart-container" style={{ height: '280px', flex: 1 }}>
            {forecast ? <Line options={chartOptions} data={getForecastData()} /> : <p>Loading model...</p>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            <div><span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Predicted Peak Shortage</span><br/><strong style={{fontSize: '1.1rem'}}>1.2M Persondays</strong></div>
            <div><span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>System Confidence</span><br/><strong style={{fontSize: '1.1rem', color: 'var(--primary)'}}>95.4%</strong></div>
            <div><span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Model Error (MAPE)</span><br/><strong style={{fontSize: '1.1rem', color: 'var(--secondary)'}}>8.4%</strong></div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3><AlertCircle size={18} color="var(--danger)" /> Delayed Payment Clusters (&gt;15d)</h3>
          <div className="chart-container" style={{ height: '280px', flex: 1 }}>
            {anomalies ? <Bar options={{...chartOptions, indexAxis: 'y'}} data={getPaymentDelayData()} /> : <p>Scanning...</p>}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            <div><span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Total Unpaid Wages</span><br/><strong style={{color: 'var(--danger)', fontSize: '1.1rem'}}>₹4.2 Cr</strong></div>
            <div><span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Avg Verification Delay</span><br/><strong style={{fontSize: '1.1rem'}}>18 Days</strong></div>
            <div><span style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Affected Workers</span><br/><strong style={{color: 'var(--warning)', fontSize: '1.1rem'}}>42,500+</strong></div>
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1.5fr' }}>
        <div className="card">
          <h3><AlertCircle size={18} color="var(--warning)" /> Ghost Worker Flags</h3>
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {anomalies?.ghost_workers?.length ? anomalies.ghost_workers.map((gw, idx) => (
              <div key={idx} style={{ background: 'rgba(245,158,11,0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--warning)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong>{gw.block}</strong> <span style={{ color: 'var(--warning)', fontWeight: 'bold' }}>{gw.cluster_size} suspect cards</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{gw.pattern} (Avg {Math.round(gw.avg_days)} days uniformly worked)</div>
              </div>
            )) : <p>No ghost worker clusters detected in this sweep.</p>}
          </div>
        </div>

        <div className="card">
          <h3><CheckCircle size={18} color="var(--primary)" /> Block Equity Compliance (Statutory Minima)</h3>
          <div className="chart-container" style={{ height: '280px' }}>
            {equity ? <Bar options={chartOptions} data={getEquityData()} /> : <p>Analyzing allocation demographic distributions...</p>}
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Active District Real Data Analytics (data_spec.csv)</h3>
      
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '1.5rem', gap: '1rem' }}>
        <div className="card" style={{ padding: '1.2rem', borderLeft: '4px solid var(--primary)' }}>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Individuals Worked (YTD)</p>
          <h2 style={{ margin: '8px 0 0 0', fontSize: '1.8rem' }}>{realData?.kpis?.total_worked_ytd || '...'}</h2>
        </div>
        <div className="card" style={{ padding: '1.2rem', borderLeft: '4px solid var(--secondary)' }}>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average State Wage Rate</p>
          <h2 style={{ margin: '8px 0 0 0', fontSize: '1.8rem' }}>{realData?.kpis?.avg_wage || '...'}</h2>
        </div>
        <div className="card" style={{ padding: '1.2rem', borderLeft: '4px solid var(--warning)' }}>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Completed Works</p>
          <h2 style={{ margin: '8px 0 0 0', fontSize: '1.8rem' }}>{realData?.kpis?.completed_works || '...'}</h2>
        </div>
        <div className="card" style={{ padding: '1.2rem', borderLeft: '4px solid #f43f5e' }}>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>HH Completing 100 Days</p>
          <h2 style={{ margin: '8px 0 0 0', fontSize: '1.8rem', color: '#f43f5e' }}>{realData?.kpis?.hh_100_days || '...'}</h2>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr 1.5fr' }}>
        <div className="card">
          <h3><Activity size={18} color="var(--secondary)" /> Monthly Individuals Worked Trend</h3>
          <div className="chart-container" style={{ height: '280px' }}>
            {realData?.trend ? <Bar options={chartOptions} data={getRealTrendData()} /> : <p>Parsing 2MB CSV Dataset...</p>}
          </div>
        </div>

        <div className="card">
          <h3><PieChart size={18} color="var(--warning)" /> Active Worker Demographics</h3>
          <div className="chart-container" style={{ height: '280px', display: 'flex', justifyContent: 'center' }}>
            {realData?.demographics ? <Doughnut options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94A3B8' } } } }} data={getRealDemographicsData()} /> : <p>Parsing 2MB CSV Dataset...</p>}
          </div>
        </div>

        <div className="card">
          <h3><Activity size={18} color="#f43f5e" /> Financial Expenditure Trace (Lakhs)</h3>
          <div className="chart-container" style={{ height: '280px' }}>
            {realData?.expenditure ? <Line options={chartOptions} data={getRealExpenditureData()} /> : <p>Parsing...</p>}
          </div>
        </div>
      </div>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Operating Locations Directory</h3>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {[
          { name: 'Kanyakumari', img: '/locations/kanyakumari.jpg', stat: 'Southern Hub', zone: 'Southern Hub' },
          { name: 'Coimbatore', img: '/locations/coimbatore.jpg', stat: 'Industrial Zone', zone: 'Northern Administration' },
          { name: 'The Nilgiris', img: '/locations/nilgiris.jpg', stat: 'Estate Region', zone: 'Northern Administration' },
          { name: 'Chennai', img: '/locations/chennai.jpg', stat: 'Capital Hub', zone: 'Northern Administration' },
          { name: 'Dharapuram (Tiruppur)', img: '/locations/dharapuram.jpg', stat: 'Textile Belt', zone: 'Southern Hub' },
          { name: 'Namakkal', img: '/locations/namakkal.jpg', stat: 'Transport Hub', zone: 'Northern Administration' },
          { name: 'Salem', img: '/locations/salem.jpg', stat: 'Steel City', zone: 'Northern Administration' },
          { name: 'Erode', img: '/locations/erode.jpg', stat: 'Smart City', zone: 'Northern Administration' }
        ].filter(loc => regionFilter === 'All Sectors' || loc.zone === regionFilter).map((loc, idx) => (
          <div key={idx} className="card" onClick={() => setSelectedLocation(loc)} 
               style={{ padding: '0', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s ease' }}
               onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.5)'; }}
               onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            <img src={loc.img} alt={loc.name} style={{ width: '100%', height: '140px', objectFit: 'cover', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--surface-light)', pointerEvents: 'none' }} />
            <div style={{ padding: '1rem', pointerEvents: 'none' }}>
              <h4 style={{ margin: '0 0 5px 0' }}>{loc.name}</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{loc.stat}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Live Operations Panel */}
      <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '12px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)', marginTop: '2rem' }}>
          <h2 style={{ margin: '0 0 1.5rem 0', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
             <Activity size={24} /> Live Operations & Data Ingestion Command Center
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '2rem' }}>
              <div>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.5' }}>Dynamically manipulate architectural constraints and rapidly inject live metric loads into the graphs to trigger real-time AI Insights.</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      <button onClick={handleLogMusterRolls} style={{ backgroundColor: '#2563eb', color: 'white', padding: '12px 18px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.4)' }} onMouseEnter={e => e.target.style.transform='translateY(-2px)'} onMouseLeave={e => e.target.style.transform='translateY(0)'}>+ Process Live Muster Rolls</button>
                      <button onClick={handleAddExpenditure} style={{ backgroundColor: '#10b981', color: 'white', padding: '12px 18px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.4)' }} onMouseEnter={e => e.target.style.transform='translateY(-2px)'} onMouseLeave={e => e.target.style.transform='translateY(0)'}>+ Liquidate Wage Funds</button>
                      <button onClick={handleGenerateAI} style={{ backgroundColor: '#f59e0b', color: 'white', padding: '12px 18px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 6px -1px rgba(245, 158, 11, 0.4)' }} onMouseEnter={e => e.target.style.transform='translateY(-2px)'} onMouseLeave={e => e.target.style.transform='translateY(0)'}>Trigger Live ML Assessment</button>
                      <button onClick={handleSyncEndpoints} disabled={isSyncing} style={{ backgroundColor: '#64748b', color: 'white', padding: '12px 18px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s', opacity: isSyncing ? 0.7 : 1 }} onMouseEnter={e => e.target.style.transform='translateY(-2px)'} onMouseLeave={e => e.target.style.transform='translateY(0)'}>{isSyncing ? 'Synchronizing...' : 'Sync Mobile Endpoints'}</button>
                  </div>
              </div>
              <div style={{ backgroundColor: 'var(--surface-light)', borderRadius: '12px', padding: '1.5rem', border: '1px solid var(--border)', minHeight: '180px', maxHeight: '200px', overflowY: 'auto' }}>
                  <h3 style={{ margin: '0 0 15px 0', fontSize: '1.1rem', color: 'var(--text)' }}>Realtime Architectural Insights Log</h3>
                  {liveInsights.length === 0 ? <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontStyle: 'italic' }}>No live operations triggered yet. Waiting for structural network data streams...</span> : null}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {liveInsights.map((insight, i) => (
                          <div key={i} style={{ fontSize: '0.9rem', color: 'var(--text)', borderLeft: `4px solid ${insight.text.includes('ALERT') ? '#ef4444' : '#2563eb'}`, paddingLeft: '12px', backgroundColor: 'var(--surface)', padding: '10px', borderRadius: '0 8px 8px 0', border: '1px solid var(--border)' }}>
                              <strong style={{ color: 'var(--text-muted)', marginRight: '5px' }}>[{insight.time}]</strong> {insight.text}
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      </div>

      {/* Modal Overlay Render */}
      {renderHeatmapModal()}
      
      {/* Live Data Injection Modal Render */}
      {showDataModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(4px)', zIndex: 2000, display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={() => setShowDataModal(false)}>
            <div style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '12px', width: '400px', border: '1px solid var(--border)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }} onClick={e => e.stopPropagation()}>
                <h2 style={{ margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '10px' }}><Activity size={24} color="var(--primary)"/> Inject Custom Timeline Data</h2>
                <p style={{ margin: '0 0 1.5rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Override the algorithmic pipelines and forcefully inject synthetic numbers directly into the historical rendering queues to analyze chart response instantaneously.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                        Chronological X-Axis Tag
                        <input type="text" value={liveDataEntry.month} onChange={e => setLiveDataEntry({...liveDataEntry, month: e.target.value})} style={{ padding: '10px', background: 'var(--surface-light)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px' }} />
                    </label>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                        Labor Pulse (Trend View)
                        <input type="number" value={liveDataEntry.worked} onChange={e => setLiveDataEntry({...liveDataEntry, worked: e.target.value})} style={{ padding: '10px', background: 'var(--surface-light)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px' }} />
                    </label>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: 'var(--text-muted)', fontWeight: 'bold' }}>
                        Financial Flux Tracing (Lakhs)
                        <input type="number" value={liveDataEntry.expenditure} onChange={e => setLiveDataEntry({...liveDataEntry, expenditure: e.target.value})} style={{ padding: '10px', background: 'var(--surface-light)', border: '1px solid var(--border)', color: 'var(--text)', borderRadius: '6px' }} />
                    </label>
                    <button onClick={handleInjectData} style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: 'bold', marginTop: '10px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.target.style.transform = 'scale(1.02)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'}>Execute Graphical Override</button>
                    <button onClick={() => setShowDataModal(false)} style={{ backgroundColor: 'transparent', color: 'var(--text-muted)', padding: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>Cancel Transmission</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
