import React from 'react';

export function TutorialsPage({ navigate }) {
  return (
    <div className="main-content">
      <header className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ height: '2px', width: '3rem', backgroundColor: 'var(--secondary)' }}></div>
          <span className="page-eyebrow" style={{ marginBottom: 0 }}>Archive V.04</span>
        </div>
        <h1 className="page-title">TUTORIAL REPOSITORY <span className="highlight">//DARK</span></h1>
        <p className="page-subtitle" style={{ maxWidth: '48rem' }}>
          A high-density technical index of IoT implementations, protocols, and architectural patterns. Form follows function in every line of code deployed by our community.
        </p>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        {/* Main Featured Tutorial */}
        <div 
           onClick={() => navigate('/docs/module-03')}
           className="tutorial-featured-card" 
           style={{ 
             minHeight: '400px', 
             position: 'relative', 
             overflow: 'hidden', 
             border: '1px solid var(--border-strong)',
             cursor: 'pointer',
             display: 'flex',
             flexDirection: 'column',
             justifyContent: 'flex-end',
             padding: '3rem',
             backgroundImage: 'url(/tls_handshake.png)',
             backgroundSize: 'cover',
             backgroundPosition: 'center'
           }}>
          {/* Dark Overlay for readability */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14, 18, 20, 1) 0%, rgba(14, 18, 20, 0.4) 50%, transparent 100%)', zIndex: 0 }}></div>
          
          <div style={{ position: 'relative', zIndex: 1, maxWidth: '42rem' }}>
            <span className="card-tag" style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'inline-block' }}>PR-01_PROTOCOL</span>
            <h2 className="card-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>TLS 1.3 HANDSHAKE OPTIMIZATION</h2>
            <p style={{ fontSize: '1rem', opacity: 0.8, lineHeight: 1.6, marginBottom: '2rem' }}>
              Deep dive into scalable message security in extreme latency environments. Implementing absolute zero-trust verification on edge compute nodes via Elliptic Curve Cryptography.
            </p>
            <button className="btn-secondary">READ_LOG // 12 MIN</button>
          </div>
        </div>

        {/* Secondary Tutorials Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '1rem' }}>
          {[ 
            { tag: 'KERNEL OPERATIONS', title: 'RTOS SCHEDULING ALGORITHMS', desc: 'Preemptive interrupt handling mapped to DMA offload procedures.' },
            { tag: 'BROKER LOGIC', title: 'MQTT QOS 2 GUARANTEES', desc: 'Ensuring absolute delivery under dropping 2G network conditions.' },
            { tag: 'MESH TOPOLOGY', title: 'LORA CLUSTER HEALING', desc: 'Self-organized routing tables for deep rural edge deployments.' }
          ].map((item, i) => (
            <div key={i} className="home-feature-card" style={{ border: '1px solid var(--border)', padding: '2.5rem' }}>
              <span style={{ fontSize: '0.6rem', letterSpacing: '0.1em', fontFamily: 'var(--display)', color: 'var(--secondary)', marginBottom: '1rem', display: 'block' }}>{item.tag}</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', lineHeight: 1.3 }}>{item.title}</h3>
              <p style={{ fontSize: '0.875rem', opacity: 0.7, lineHeight: 1.6, marginBottom: '2rem' }}>{item.desc}</p>
              <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', width: '100%' }}>
                <span style={{ cursor: 'pointer', fontFamily: 'var(--display)', fontSize: '0.6875rem', color: 'var(--primary)', letterSpacing: '0.1em' }}>INITIALIZE SEQUENCE &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
