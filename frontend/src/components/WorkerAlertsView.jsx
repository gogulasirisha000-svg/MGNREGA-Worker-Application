import React, { useState } from 'react';
import { Bell, Phone, CheckCircle, Clock, AlertTriangle, Fingerprint } from 'lucide-react';

export default function WorkerAlertsView() {
  const [alerts, setAlerts] = useState([
    { id: 'GRV-9921', name: 'Lakshmi V.', cardId: 'TN-14-002-192', issue: 'Wages not deposited in bank account despite 21 days past muster roll closure.', phone: '+91 94432 11092', location: 'Dharapuram Sector', status: 'Pending Verification', severity: 'Critical', date: '2 hours ago' },
    { id: 'GRV-9918', name: 'R. Velkumaran', cardId: 'TN-12-881-404', issue: 'Worksite drinking water and shade facilities critically short as mandated by Act.', phone: '+91 98940 55123', location: 'Coimbatore Hub', status: 'In Progress', severity: 'Medium', date: '1 day ago' },
    { id: 'GRV-9874', name: 'Saraswathi N.', cardId: 'TN-10-441-008', issue: 'Refused 100-day employment guarantee allocation under false pretext by contractor.', phone: '+91 97881 22910', location: 'Salem Region', status: 'Resolved', severity: 'High', date: '3 days ago' },
    { id: 'GRV-9840', name: 'Muthusamy K.', cardId: 'TN-05-112-993', issue: 'Medical accident onsite; compensation application stalled at block processing layer.', phone: '+91 90871 44521', location: 'Erode Smart City', status: 'Pending Verification', severity: 'Critical', date: '5 hours ago' }
  ]);

  const [activeCall, setActiveCall] = useState(null);

  const handleVerify = (id) => {
      setActiveCall(id);
      setTimeout(() => setActiveCall(null), 3500); // simulate call completion
  };

  return (
    <div>
      <div className="header">
        <div>
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}><Bell style={{display: 'inline', marginRight: '10px'}}/> Worker Support & Alerts Hub</h2>
          <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Direct oversight on grassroots worker grievances, identity verification, and dispute resolution logic.</p>
        </div>
      </div>

      <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--secondary)', margin: '2rem 0', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Fingerprint size={24} color="var(--secondary)" />
          <strong style={{color: 'var(--text)'}}>Identity Verification Gateway:</strong> 
          <span style={{color: 'var(--text-muted)'}}>Administrators must strictly utilize the registered Aadhar-linked mobile contact details provided below to securely verify issue legitimacy before escalating to block tribunals.</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {alerts.map((alert) => (
            <div key={alert.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: alert.severity === 'Critical' ? '3px solid var(--danger)' : '3px solid var(--warning)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.8rem' }}>
                    <div>
                        <strong style={{ fontSize: '1.2rem', color: 'var(--text)' }}>{alert.name}</strong> <span style={{ color: 'var(--primary)', marginLeft: '10px', fontSize: '0.9rem' }}>Job Card: {alert.cardId}</span>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Location: {alert.location} • Filed: {alert.date}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'inline-block', backgroundColor: alert.status === 'Resolved' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(51, 65, 85, 0.5)', color: alert.status === 'Resolved' ? 'var(--success)' : 'var(--text)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                            {alert.status === 'Resolved' && <CheckCircle size={14} style={{verticalAlign: 'text-bottom', marginRight: '4px'}}/>}
                            {alert.status === 'In Progress' && <Clock size={14} style={{verticalAlign: 'text-bottom', marginRight: '4px'}}/>}
                            {alert.status === 'Pending Verification' && <AlertTriangle size={14} style={{verticalAlign: 'text-bottom', marginRight: '4px'}}/>}
                            {alert.status}
                        </span>
                    </div>
                </div>
                
                <div>
                    <h4 style={{ margin: '0 0 5px 0', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Stated Issue</h4>
                    <p style={{ margin: 0, fontSize: '1rem', lineHeight: '1.5' }}>{alert.issue}</p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--surface-light)', padding: '1rem', borderRadius: '8px' }}>
                    <div>
                        <h4 style={{ margin: '0 0 5px 0', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Aadhar-Linked Contact</h4>
                        <strong style={{ fontSize: '1.2rem', color: 'var(--text)' }}>{alert.phone}</strong>
                    </div>
                    <button 
                        onClick={() => handleVerify(alert.id)}
                        disabled={alert.status === 'Resolved' || activeCall === alert.id}
                        style={{ 
                            display: 'flex', alignItems: 'center', gap: '8px', 
                            padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: alert.status === 'Resolved' ? 'not-allowed' : 'pointer',
                            backgroundColor: activeCall === alert.id ? 'var(--warning)' : (alert.status === 'Resolved' ? 'var(--surface)' : 'var(--primary)'),
                            color: alert.status === 'Resolved' ? 'var(--text-muted)' : '#fff',
                            border: 'none', transition: 'all 0.2s'
                        }}
                    >
                        <Phone size={18} />
                        {activeCall === alert.id ? 'Initiating Secure Call...' : (alert.status === 'Resolved' ? 'Case Closed' : 'Call & Verify Issue')}
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
