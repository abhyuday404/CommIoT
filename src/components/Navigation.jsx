import React from 'react';
import {
  CloudIcon,
  CpuIcon,
  NetworkIcon,
  RocketIcon,
  ServerIcon,
  SlidersIcon,
  ThermometerIcon,
  ToggleIcon,
  UserIcon,
  WifiIcon,
  ZapIcon,
} from './Icons';
import { useAuth } from '../context/useAuth';

export function Navigation({ path, navigate }) {
  const { user, logout } = useAuth();
  const isDocs = path.startsWith('/docs');
  const operatorLabel = user?.displayName ?? 'Guest';
  const operatorStatus = user ? 'SESSION ACTIVE' : 'AUTH REQUIRED';

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <>
      <nav className="top-nav">
        <button onClick={() => navigate('/')} className="brand" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
          CommIoT
        </button>
        <div className="nav-links">
          <button className={`nav-link ${path === '/tutorials' ? 'active' : ''}`} onClick={() => navigate('/tutorials')}>
            Tutorials
          </button>
          <button className={`nav-link ${path === '/forum' ? 'active' : ''}`} onClick={() => navigate('/forum')}>
            Forum
          </button>
          <button className={`nav-link ${isDocs ? 'active' : ''}`} onClick={() => navigate('/docs/module-01')}>
            Docs
          </button>
        </div>
        <div className="nav-session">
          <div className="nav-operator" role="status" aria-live="polite">
            <span className="nav-operator-label">{operatorStatus}</span>
            <span className="nav-operator-name">{operatorLabel}</span>
          </div>
          {user ? (
            <button className="nav-auth-btn" onClick={handleLogout}>
              Sign Out
            </button>
          ) : (
            <button className="nav-auth-btn" onClick={() => navigate('/profile')}>
              Sign In
            </button>
          )}
          <button
            className={`nav-icon ${path === '/profile' ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={(event) => {
              event.preventDefault();
              navigate('/profile');
            }}
          >
            <span style={{ pointerEvents: 'none', display: 'flex' }}>
              <UserIcon size={18} />
            </span>
          </button>
        </div>
      </nav>
      {path !== '/' && (
        <aside className="side-nav">
          <div>
            <div className="nav-section-title">IOT STARTER GUIDE</div>
            <div className="nav-section-subtitle">BEGINNER CURRICULUM</div>
          </div>
          <button className={`side-nav-btn ${path === '/docs/module-01' || path === '/docs' ? 'active' : ''}`} onClick={() => navigate('/docs/module-01')}>
            <span className="side-nav-icon">
              <ServerIcon size={18} />
            </span>{' '}
            MODULE 01 — INTRO
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-02' ? 'active' : ''}`} onClick={() => navigate('/docs/module-02')}>
            <span className="side-nav-icon">
              <ZapIcon size={18} />
            </span>{' '}
            MODULE 02 — HW BASICS
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-03' ? 'active' : ''}`} onClick={() => navigate('/docs/module-03')}>
            <span className="side-nav-icon">
              <ToggleIcon size={18} />
            </span>{' '}
            MODULE 03 — DIGITAL I/O
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-04' ? 'active' : ''}`} onClick={() => navigate('/docs/module-04')}>
            <span className="side-nav-icon">
              <SlidersIcon size={18} />
            </span>{' '}
            MODULE 04 — ANALOG/PWM
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-05' ? 'active' : ''}`} onClick={() => navigate('/docs/module-05')}>
            <span className="side-nav-icon">
              <ThermometerIcon size={18} />
            </span>{' '}
            MODULE 05 — SENSORS
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-06' ? 'active' : ''}`} onClick={() => navigate('/docs/module-06')}>
            <span className="side-nav-icon">
              <CpuIcon size={18} />
            </span>{' '}
            MODULE 06 — ACTUATORS
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-07' ? 'active' : ''}`} onClick={() => navigate('/docs/module-07')}>
            <span className="side-nav-icon">
              <WifiIcon size={18} />
            </span>{' '}
            MODULE 07 — WI-FI & WEB
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-08' ? 'active' : ''}`} onClick={() => navigate('/docs/module-08')}>
            <span className="side-nav-icon">
              <NetworkIcon size={18} />
            </span>{' '}
            MODULE 08 — MQTT
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-09' ? 'active' : ''}`} onClick={() => navigate('/docs/module-09')}>
            <span className="side-nav-icon">
              <CloudIcon size={18} />
            </span>{' '}
            MODULE 09 — CLOUD
          </button>
          <button className={`side-nav-btn ${path === '/docs/module-10' ? 'active' : ''}`} onClick={() => navigate('/docs/module-10')}>
            <span className="side-nav-icon">
              <RocketIcon size={18} />
            </span>{' '}
            MODULE 10 — CAPSTONE
          </button>
        </aside>
      )}
    </>
  );
}
