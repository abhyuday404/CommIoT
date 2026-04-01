import React from 'react';
import { CpuIcon, NetworkIcon, WifiIcon, ServerIcon, LockIcon } from '../components/Icons';

export function ProfilePage() {
  const metrics = [
    { label: 'CURRICULUM', value: '4/5', text: 'MODULES' },
    { label: 'TELEMETRY', value: '<12ms', text: 'LATENCY' },
    { label: 'NETWORK', value: 'MESH', text: 'TOPOLOGY' }
  ];

  const modules = [
    { name: 'ARCHITECTURE', status: 'CLEARED', icon: <ServerIcon size={20}/>, c: 'var(--primary)' },
    { name: 'CONNECTIVITY', status: 'CLEARED', icon: <WifiIcon size={20}/>, c: 'var(--primary)' },
    { name: 'SECURITY', status: 'CLEARED', icon: <LockIcon size={20}/>, c: 'var(--primary)' },
    { name: 'RTOS L1', status: 'CLEARED', icon: <CpuIcon size={20}/>, c: 'var(--primary)' },
    { name: 'TOPOLOGY', status: 'PENDING', icon: <NetworkIcon size={20}/>, c: 'var(--border-strong)' }
  ];

  return (
    <div className="main-content">
      <header className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ height: '2px', width: '3rem', backgroundColor: 'var(--primary)' }}></div>
          <span className="page-eyebrow" style={{ marginBottom: 0 }}>SYS_ADMIN // IDENTIFIED</span>
        </div>
        <h1 className="page-title">USER PORTAL</h1>
        <p className="page-subtitle" style={{ maxWidth: '42rem' }}>
          Tracking your navigation through the CommIoT edge pipeline. Verify learning metrics or inject custom technical patterns into the archive.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '4rem' }}>
        {/* Progression Analytics */}
        <section>
          <h2 className="hero-eyebrow" style={{ marginBottom: '1.5rem' }}>LEARNING TELEMETRY</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
            {metrics.map((m, i) => (
              <div key={i} style={{ border: '1px solid var(--border-strong)', padding: '2rem 1.5rem', backgroundColor: 'var(--surface-low)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.625rem', fontFamily: 'var(--display)', color: 'var(--text)', opacity: 0.6, letterSpacing: '0.1em' }}>{m.label}</span>
                <span style={{ fontSize: '2.5rem', fontFamily: 'var(--sans)', fontWeight: '800', lineHeight: 1 }}>{m.value}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600' }}>{m.text}</span>
              </div>
            ))}
          </div>

          <h2 className="hero-eyebrow" style={{ marginBottom: '1.5rem' }}>MODULE COMPLETION MATRIX</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {modules.map((mod, i) => (
              <div key={i} style={{ display: 'flex', border: '1px solid var(--border)', backgroundColor: 'var(--bg)', padding: '1rem 2rem', alignItems: 'center', justifyContent: 'space-between', borderLeft: `4px solid ${mod.c}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <span style={{ color: mod.c }}>{mod.icon}</span>
                  <span style={{ fontFamily: 'var(--sans)', fontSize: '1rem', fontWeight: 600 }}>{mod.name}</span>
                </div>
                <span style={{ fontFamily: 'var(--display)', fontSize: '0.625rem', letterSpacing: '0.1em', padding: '0.25rem 0.5rem', border: `1px solid ${mod.c}`, color: mod.c }}>
                  {mod.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Community Contributions */}
        <section style={{ borderTop: '1px solid var(--border)', paddingTop: '4rem' }}>
          <h2 className="hero-eyebrow" style={{ marginBottom: '1.5rem' }}>YOUR ARCHIVE REPOSITORY</h2>
          
          <div style={{ padding: '3rem', border: '1px dashed var(--border-strong)', backgroundColor: 'var(--surface-low)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ fontSize: '3rem', opacity: 0.2, marginBottom: '1rem' }}>+</span>
            <h3 style={{ fontFamily: 'var(--sans)', fontSize: '1.25rem', marginBottom: '1rem' }}>Initiate Technical Upload</h3>
            <p style={{ fontSize: '0.875rem', opacity: 0.7, maxWidth: '28rem', marginBottom: '2rem' }}>
              Distribute your edge architecture patterns to the CommIoT grid. Contributions are authenticated and verified by the community.
            </p>
            <button className="btn-primary" onClick={() => alert('INITIALIZATION: File upload dialog simulated.')}>
              ADD TUTORIAL
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
