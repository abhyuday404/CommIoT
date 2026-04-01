import React from 'react';
import { ServerIcon, WifiIcon, LockIcon, CpuIcon, NetworkIcon, UserIcon } from './Icons';

export function Navigation({ path, navigate }) {
  const isDocs = path.startsWith('/docs');
  return (
    <>
      <nav className="top-nav">
        <button onClick={() => navigate('/')} className="brand" style={{background: 'none', border: 'none', cursor: 'pointer', padding: 0}}>
          CommIoT
        </button>
        <div className="nav-links">
          <button className={`nav-link ${path === '/tutorials' ? 'active' : ''}`} onClick={() => navigate('/tutorials')}>Tutorials</button>
          <button className={`nav-link ${path === '/forum' ? 'active' : ''}`} onClick={() => navigate('/forum')}>Forum</button>
          <button className={`nav-link ${isDocs ? 'active' : ''}`} onClick={() => navigate('/docs/module-01')}>Docs</button>
        </div>
        <div className="nav-icons">
          <button 
            className={`nav-icon ${path === '/profile' ? 'active' : ''}`} 
            style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}} 
            onClick={(e) => {
              e.preventDefault();
              navigate('/profile');
            }}
          >
            <span style={{ pointerEvents: 'none', display: 'flex' }}><UserIcon size={18} /></span>
          </button>
        </div>
      </nav>
      {path !== '/' && (
        <aside className="side-nav">
          <div>
            <div className="nav-section-title">IOT CORE</div>
            <div className="nav-section-subtitle">TECHNICAL TRACK</div>
          </div>
          <button className={`side-nav-btn ${path === '/docs/module-01' || path === '/docs' ? 'active' : ''}`} onClick={() => navigate('/docs/module-01')}>
            <span className="side-nav-icon"><ServerIcon size={18} /></span> MODULE 01
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-02' ? 'active' : ''}`} onClick={() => navigate('/docs/module-02')}>
            <span className="side-nav-icon"><WifiIcon size={18} /></span> MODULE 02
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-03' ? 'active' : ''}`} onClick={() => navigate('/docs/module-03')}>
            <span className="side-nav-icon"><LockIcon size={18} /></span> MODULE 03
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-04' ? 'active' : ''}`} onClick={() => navigate('/docs/module-04')}>
            <span className="side-nav-icon"><CpuIcon size={18} /></span> MODULE 04
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-05' ? 'active' : ''}`} onClick={() => navigate('/docs/module-05')}>
            <span className="side-nav-icon"><NetworkIcon size={18} /></span> MODULE 05
          </button>
        </aside>
      )}
    </>
  );
}
