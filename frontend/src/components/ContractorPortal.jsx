import React, { useState } from 'react';
import { User, Briefcase, FileText, UploadCloud, AlertCircle, CheckCircle, Package } from 'lucide-react';

export default function ContractorPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [uploadStatus, setUploadStatus] = useState('');
  const [lang, setLang] = useState('en');
  
  // Dynamic State Implementations
  const [materialsCount, setMaterialsCount] = useState(3);
  const [projectCount, setProjectCount] = useState(12);
  const [assetType, setAssetType] = useState('Portland Cement (Grade 43)');

  const dict = {
    en: {
      title: "Contractor Execution Terminal",
      zone: "Authorized Zone: Southern Hub | ID: CTR-8819",
      signOut: "Sign Out",
      activeProjects: "Active Projects",
      pendingMaterial: "Pending Material Dispatches",
      fundsCleared: "Funds Cleared (YTD)",
      musterRoll: "Muster Roll Digitization",
      musterDesc: "Upload the daily worker attendance sheet. This file is directly transmitted to the ML Ghost Worker analyzer at the Administrative tier.",
      clickUpload: "Click to Browse Master Roll (CSV/PDF)",
      maxSize: "max 5MB",
      uploading: "Uploading...",
      uploadSuccess: "Success: Attendance data transmitted to Administrative ML Engine.",
      materialReq: "Material Procurement Request",
      materialDesc: "Submit requisition for tools and raw materials directly to the district dispatch node.",
      assetType: "Asset Type",
      qty: "Quantity Required",
      transmitReq: "Transmit Requisition Request"
    },
    ta: {
      title: "ஒப்பந்ததாரர் செயலாக்க முனையம்",
      zone: "அங்கீகரிக்கப்பட்ட மண்டலம்: தெற்கு மையம் | ID: CTR-8819",
      signOut: "வெளியேறு",
      activeProjects: "செயலில் உள்ள திட்டங்கள்",
      pendingMaterial: "உபகரணங்கள் காத்திருப்பு",
      fundsCleared: "வழங்கப்பட்ட நிதி (YTD)",
      musterRoll: "வருகை பதிவேடு மேலாண்மை",
      musterDesc: "தினசரி தொழிலாளர் வருகை பதிவேட்டைப் பதிவேற்றவும். இந்தப் கோப்பு நேரடியாக நிர்வாக அடுக்கில் உள்ள இயந்திர கற்றலுக்கு அனுப்பப்படும்.",
      clickUpload: "வருகை பதிவேட்டை உலாவ கிளிக் செய்யவும்",
      maxSize: "அதிகபட்சம் 5MB",
      uploading: "பதிவேற்றப்படுகிறது...",
      uploadSuccess: "வெற்றி: வருகை தரவு இயந்திர கற்றல் பகுப்பாய்விக்கு அனுப்பப்பட்டது.",
      materialReq: "பொருள் கொள்முதல் கோரிக்கை",
      materialDesc: "உபகரணங்கள் மற்றும் மூலப்பொருட்களுக்கான கோரிக்கையை நேரடியாக மாவட்ட முனையத்திற்கு அனுப்பவும்.",
      assetType: "பொருளின் வகை",
      qty: "தேவையான அளவு",
      transmitReq: "கோரிக்கையை அனுப்பு"
    }
  };
  const t = dict[lang];

  const handleMusterUpload = () => {
      setUploadStatus(t.uploading);
      setTimeout(() => setUploadStatus(t.uploadSuccess), 2000);
  };

  const executeMaterialRequisition = (e) => {
      e.preventDefault();
      setMaterialsCount(prev => prev + 1);
  };

  return (
    <div style={{ backgroundColor: '#f1f5f9', minHeight: '100vh', padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Briefcase size={32} color="#2563eb" />
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.5rem', color: '#0f172a' }}>{t.title}</h1>
                    <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{t.zone}</span>
                </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setLang(lang === 'en' ? 'ta' : 'en')} style={{ backgroundColor: '#e2e8f0', color: '#1e293b', border: 'none', padding: '10px 15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                  {lang === 'en' ? 'தமிழ்' : 'English'}
              </button>
              <button style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>{t.signOut}</button>
            </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h3 style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', textTransform: 'uppercase' }}>{t.activeProjects}</h3>
                    <button onClick={() => setProjectCount(p => p + 1)} style={{ backgroundColor: '#e2e8f0', border: 'none', borderRadius: '50%', width: '25px', height: '25px', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
                </div>
                <strong style={{ fontSize: '2rem', color: '#0f172a' }}>{projectCount}</strong>
            </div>
            <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '0.95rem', textTransform: 'uppercase' }}>{t.pendingMaterial}</h3>
                <strong style={{ fontSize: '2rem', color: '#f59e0b', transition: 'all 0.3s' }}>{materialsCount}</strong>
            </div>
            <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '0.95rem', textTransform: 'uppercase' }}>{t.fundsCleared}</h3>
                <strong style={{ fontSize: '2rem', color: '#10b981' }}>₹14.2 L</strong>
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h2 style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '0 0 1rem 0' }}><UploadCloud color="#2563eb" /> {t.musterRoll}</h2>
                <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>{t.musterDesc}</p>
                <div style={{ border: '2px dashed #cbd5e1', padding: '3rem', textAlign: 'center', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#f8fafc' }} onClick={handleMusterUpload}>
                    <FileText size={48} color="#94a3b8" style={{ marginBottom: '10px' }} />
                    <p style={{ color: '#334155', fontWeight: 'bold', margin: '0 0 5px 0' }}>{t.clickUpload}</p>
                    <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{t.maxSize}</span>
                </div>
                {uploadStatus && <div style={{ marginTop: '1rem', padding: '10px', backgroundColor: uploadStatus.includes('Error') ? '#fef2f2' : '#ecfdf5', color: uploadStatus.includes('Error') ? '#dc2626' : '#059669', borderRadius: '6px', fontWeight: 'bold' }}>{uploadStatus}</div>}
            </div>

            <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h2 style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '0 0 1rem 0' }}><Package color="#f59e0b" /> {t.materialReq}</h2>
                <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>{t.materialDesc}</p>
                
                <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={executeMaterialRequisition}>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: '#334155', fontWeight: 'bold' }}>
                        {t.assetType}
                        <select value={assetType} onChange={e => setAssetType(e.target.value)} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                            <option>Portland Cement (Grade 43)</option>
                            <option>Excavation Tools</option>
                            <option>Safety Gear & Tents</option>
                        </select>
                    </label>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', color: '#334155', fontWeight: 'bold' }}>
                        {t.qty}
                        <input type="number" defaultValue={50} style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
                    </label>
                    <button style={{ backgroundColor: '#2563eb', color: 'white', padding: '12px', border: 'none', borderRadius: '6px', fontWeight: 'bold', marginTop: '10px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={e => e.target.style.transform='scale(1.02)'} onMouseLeave={e => e.target.style.transform='scale(1)'}>
                        {t.transmitReq}
                    </button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
}
