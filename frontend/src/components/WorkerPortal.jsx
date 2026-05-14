import React, { useState } from 'react';
import { User, Wallet, ShieldAlert, CreditCard, Send, MapPin, AlertTriangle, Phone } from 'lucide-react';

export default function WorkerPortal() {
  const [grievanceText, setGrievanceText] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lang, setLang] = useState('en');

  // Dynamic State
  const [daysWorked, setDaysWorked] = useState(85);
  const [grievanceHistory, setGrievanceHistory] = useState([
      { date: '12-Apr', text: 'Safety gear was delivered correctly today.' }
  ]);

  const dict = {
    en: {
      jobCard: "Job Card:",
      daysWorked: "Days Worked",
      guarantee: "100-Day Guarantee",
      eligible: "Eligible for 15 additional days before March 31.",
      dbt: "Direct Benefit Transfer (DBT)",
      credited: "Credited successfully to Bank (...8812)",
      fileGrievance: "File Direct Grievance",
      grievanceDesc: "This form pipes your exact complaint directly to the District Administrative Oversight Terminal.",
      placeholder: "E.g. Wages have been delayed for 22 days... or Site lacks drinking water.",
      transmit: "Transmit Emergency Alert",
      successMsg: "Report Transmitted Successfully",
      successDesc: "The administrative dashboard has received your alert.",
      activeSite: "Active Worksite Assignment",
      project: "Project: Village Pond Restoration (Phase 2)",
      location: "Location: Southern Hub, Block 44-A",
      supervisor: "Supervisor (Mate): K. Murugan",
      contact: "Contact:",
      safetyAlert: "Safety Advisory",
      heatWarning: "Severe heat index flag today (38°C). Extra shaded tents and ORS packets have been structurally mandated safely at your site by the District Collector."
    },
    ta: {
      jobCard: "பணி அட்டை:",
      daysWorked: "வேலை செய்த நாட்கள்",
      guarantee: "100-நாள் உத்தரவாதம்",
      eligible: "மார்ச் 31 க்கு முன் மேலும் 15 நாட்களுக்கு தகுதியுடையவர்.",
      dbt: "நேரடி பயன் பரிமாற்றம் (DBT)",
      credited: "வங்கி கணக்கில் வெற்றிகரமாக வரவு வைக்கப்பட்டது (...8812)",
      fileGrievance: "நேரடி குறைபாட்டை பதிவு செய்",
      grievanceDesc: "இந்த படிவம் உங்கள் புகாரை நேரடியாக மாவட்ட நிர்வாக கண்காணிப்பு முனையத்திற்கு அனுப்பும்.",
      placeholder: "உதாரணம்: 22 நாட்களாக ஊதியம் தாமதமாகிறது... அல்லது தளத்தில் குடிநீர் இல்லை.",
      transmit: "அவசர செய்தியை அனுப்பு",
      successMsg: "அறிக்கை வெற்றிகரமாக அனுப்பப்பட்டது",
      successDesc: "நிர்வாக டாஷ்போர்டு உங்கள் எச்சரிக்கையைப் பெற்றுள்ளது.",
      activeSite: "தற்போதைய பணித்தளம்",
      project: "திட்டம்: கிராம குளத்தை சீரமைத்தல்",
      location: "இடம்: தெற்கு மையம், தொகுதி 44-A",
      supervisor: "மேற்பார்வையாளர்: கே. முருகன்",
      contact: "தொடர்புக்கு:",
      safetyAlert: "பாதுகாப்பு எச்சரிக்கை",
      heatWarning: "இன்று அதிக வெப்பம் (38°C). உங்கள் பணித்தளத்தில் கூடுதல் கூடாரங்கள் மற்றும் ORS வழங்க மாவட்ட ஆட்சியரால் உத்தரவிடப்பட்டுள்ளது."
    }
  };
  const t = dict[lang];

  const handleClockIn = () => {
      if (daysWorked < 100) setDaysWorked(d => d + 1);
  };

  const handleSubmit = (e) => {
      e.preventDefault();
      setGrievanceHistory([{ date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), text: grievanceText }, ...grievanceHistory]);
      setSubmitted(true);
      setTimeout(() => { setSubmitted(false); setGrievanceText(''); }, 3000);
  };

  return (
    <div style={{ backgroundColor: '#e2e8f0', minHeight: '100vh', display: 'flex', justifyContent: 'center', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Mobile-Constrained Container */}
      <div style={{ backgroundColor: '#ffffff', width: '100%', maxWidth: '480px', minHeight: '100vh', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', position: 'relative' }}>
        
        <header style={{ backgroundColor: '#2563eb', color: 'white', padding: '2rem 1.5rem', borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '50px', height: '50px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <User size={28} color="white" />
                    </div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.4rem' }}>Lakshmi V.</h2>
                        <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>{t.jobCard} TN-14-002-192</span>
                    </div>
                </div>
                <button 
                  onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} 
                  style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', fontWeight: 'bold', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}>
                  {lang === 'en' ? 'தமிழ்' : 'English'}
                </button>
            </div>
        </header>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '-1rem' }}>
            
            {/* Guarantee Tracker */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b' }}><CreditCard size={18} color="#2563eb"/> 100-Day Employment Ledger</h3>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#64748b', fontWeight: 'bold' }}>{t.daysWorked}</span>
                    <strong style={{ color: '#2563eb' }}>{daysWorked} / {t.guarantee}</strong>
                </div>
                <div style={{ width: '100%', height: '12px', backgroundColor: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{ width: `${daysWorked}%`, height: '100%', backgroundColor: '#2563eb', borderRadius: '10px', transition: 'width 0.5s ease-out' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                    <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0 }}>{t.eligible}</p>
                    <button onClick={handleClockIn} disabled={daysWorked >= 100} style={{ backgroundColor: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe', padding: '6px 12px', borderRadius: '6px', fontWeight: 'bold', cursor: daysWorked >= 100 ? 'not-allowed' : 'pointer', fontSize: '0.8rem', opacity: daysWorked >= 100 ? 0.5 : 1 }}>+ Log Shift</button>
                </div>
            </div>

            {/* Wage Tracker */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b' }}><Wallet size={18} color="#10b981"/> {t.dbt}</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ backgroundColor: '#ecfdf5', padding: '15px', borderRadius: '12px' }}>
                        <Wallet size={24} color="#10b981" />
                    </div>
                    <div>
                        <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#1e293b' }}>₹ 2,450</h4>
                        <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 'bold' }}>{t.credited}</span>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>Transaction ID: DBT-491-002 • 2 days ago</div>
                    </div>
                </div>
            </div>

            {/* Active Worksite Detail */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 15px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b' }}><MapPin size={18} color="#0284c7"/> {t.activeSite}</h3>
                
                <div style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd', padding: '15px', borderRadius: '12px', marginBottom: '15px' }}>
                    <h4 style={{ margin: '0 0 8px 0', color: '#0369a1', fontSize: '1.05rem' }}>{t.project}</h4>
                    <span style={{ display: 'block', fontSize: '0.9rem', color: '#0c4a6e', marginBottom: '10px' }}>{t.location}</span>
                    <hr style={{ border: 'none', borderTop: '1px solid #bae6fd', margin: '10px 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.9rem', color: '#0369a1', fontWeight: 'bold' }}>{t.supervisor}</span>
                        <a href="tel:+919443211099" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#0284c7', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 'bold' }}><Phone size={14}/> {t.contact} +91 94432...</a>
                    </div>
                </div>

                <div style={{ backgroundColor: '#fffbeb', borderLeft: '4px solid #f59e0b', padding: '12px 15px', borderRadius: '8px' }}>
                    <strong style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#b45309', fontSize: '0.9rem', marginBottom: '5px' }}><AlertTriangle size={16}/> {t.safetyAlert}</strong>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#92400e', lineHeight: 1.4 }}>{t.heatWarning}</p>
                </div>
            </div>

            {/* Grievance Pipe */}
            <div style={{ backgroundColor: '#fff', border: '1px solid #fecaca', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(239, 68, 68, 0.1)' }}>
                <h3 style={{ margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c' }}><ShieldAlert size={18} color="#ef4444"/> {t.fileGrievance}</h3>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '15px' }}>{t.grievanceDesc}</p>
                
                {submitted ? (
                    <div style={{ backgroundColor: '#fef2f2', padding: '15px', borderRadius: '8px', textAlign: 'center', border: '1px dashed #ef4444' }}>
                        <strong style={{ color: '#dc2626' }}>{t.successMsg}</strong>
                        <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#ef4444' }}>{t.successDesc}</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <textarea 
                            value={grievanceText}
                            onChange={e => setGrievanceText(e.target.value)}
                            placeholder={t.placeholder}
                            style={{ width: '100%', padding: '12px', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #cbd5e1', minHeight: '100px', resize: 'vertical' }}
                            required
                        ></textarea>
                        <button style={{ backgroundColor: '#ef4444', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.target.style.transform='scale(1.02)'} onMouseLeave={e => e.target.style.transform='scale(1)'}>
                            <Send size={18} /> {t.transmit}
                        </button>
                    </form>
                )}

                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {grievanceHistory.map((g, i) => (
                        <div key={i} style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', color: '#334155', border: '1px solid #e2e8f0' }}>
                            <strong style={{ color: '#0f172a', marginRight: '5px' }}>{g.date}:</strong> {g.text}
                        </div>
                    ))}
                </div>
            </div>

        </div>
        
      </div>
    </div>
  );
}
