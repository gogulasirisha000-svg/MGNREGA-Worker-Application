import React from 'react';
import { Settings, Save } from 'lucide-react';

export default function SettingsView() {
  return (
    <div>
      <div className="header">
        <div>
          <h2 style={{ margin: 0, fontSize: '1.8rem' }}><Settings style={{display: 'inline', marginRight: '10px'}}/> Platform Settings</h2>
          <p style={{ color: 'var(--text-muted)', margin: '5px 0 0 0' }}>Configure global thresholds, visual preferences, and backend API connections.</p>
        </div>
        <button><Save size={18}/> Save Configuration</button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '2rem' }}>
        <div className="card">
            <h3>Diagnostic & Alert Thresholds</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem'}}>
                <label style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                    System Payment Delay Alert Threshold (Days)
                    <input type="number" defaultValue={15} style={{padding: '8px', borderRadius: '4px', border: '1px solid var(--border)', background: 'var(--surface-light)', color: 'var(--text)'}} />
                </label>
                <label style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                    Ghost Worker Contiguous Days Threshold
                    <input type="number" defaultValue={45} style={{padding: '8px', borderRadius: '4px', border: '1px solid var(--border)', background: 'var(--surface-light)', color: 'var(--text)'}} />
                </label>
            </div>
        </div>
        <div className="card">
            <h3>Machine Learning Sync</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem'}}>
                <label style={{display: 'flex', flexDirection: 'column', gap: '5px'}}>
                    Live CSV Data Ingestion API Address
                    <input type="text" defaultValue="http://127.0.0.1:8080/api/" disabled style={{padding: '8px', borderRadius: '4px', border: '1px solid var(--border)', background: 'var(--surface-light)', color: 'var(--text-muted)'}} />
                </label>
                <label style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
                    <input type="checkbox" defaultChecked /> Enable Automated Hourly FastTrain (Auto-Regressive Network)
                </label>
            </div>
        </div>
      </div>
    </div>
  );
}
