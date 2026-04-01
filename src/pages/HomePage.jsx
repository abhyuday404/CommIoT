import React from 'react';
import { BookOpenIcon, UsersIcon, MessageSquareIcon } from '../components/Icons';

export function HomePage({ navigate }) {
  return (
    <div className="home-content">
      <section className="hero-banner">
        <div className="hero-eyebrow">v8.2.1-RELEASE // SYSTEM INITIALIZED</div>
        <h1 className="hero-title">Absolute Control at the <span className="highlight">Edge.</span></h1>
        <p className="hero-subtitle">
          CommIoT is a pure functionalist framework for deep edge computing. 
          Deploy secure monolith architectures across zero-trust networks with 
          unprecedented latency optimization.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate('/docs/module-01')}>
            INITIALIZE DOCS
          </button>
          <button className="btn-secondary" onClick={() => navigate('/tutorials')}>
            OPEN ARCHIVE
          </button>
        </div>
      </section>

      <section className="features-section">
        <div className="home-feature-card" onClick={() => navigate('/docs/module-01')}>
          <div className="home-feature-icon"><BookOpenIcon size={32} /></div>
          <h3 className="home-feature-title">Interactive Documentation</h3>
          <p className="home-feature-desc">
            Follow predefined modules to understand architecture, MQTT telemetry queuing, and RTOS constraints in extreme environments.
          </p>
        </div>
        
        <div className="home-feature-card" onClick={() => navigate('/tutorials')}>
          <div className="home-feature-icon"><UsersIcon size={32} /></div>
          <h3 className="home-feature-title">Community Tutorials</h3>
          <p className="home-feature-desc">
            Explore a high-density index of IoT implementations, mesh network patching algorithms, and OTA update pipelines contributed by peers.
          </p>
        </div>

        <div className="home-feature-card" onClick={() => navigate('/forum')}>
          <div className="home-feature-icon"><MessageSquareIcon size={32} /></div>
          <h3 className="home-feature-title">Threaded Forums</h3>
          <p className="home-feature-desc">
            Search through filtered repositories of specialized hardware knowledge. Debug DMA transfer contingencies alongside the CommIoT ecosystem.
          </p>
        </div>
      </section>
      
      <footer style={{ marginTop: 'auto', paddingTop: '4rem', display: 'flex', justifyContent: 'center', fontSize: '0.6rem', fontFamily: 'var(--display)', opacity: 0.4, letterSpacing: '0.1em' }}>
        <span>© COMMIOT SYSTEMS 2024</span>
      </footer>
    </div>
  );
}
