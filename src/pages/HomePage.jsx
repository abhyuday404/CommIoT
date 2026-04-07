import React, { useEffect, useState } from 'react';
import { BookOpenIcon, MessageSquareIcon, UsersIcon } from '../components/Icons';
import { siteApi } from '../lib/api';

const defaultStats = {
  docs: 10,
  threads: 0,
  tutorials: 0,
  operators: 0,
};

export function HomePage({ navigate }) {
  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const payload = await siteApi.getStats();
        if (!cancelled) {
          setStats(payload);
        }
      } catch {
        if (!cancelled) {
          setStats(defaultStats);
        }
      }
    }

    loadStats();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="home-content">
      <section className="hero-banner">
        <div className="hero-eyebrow">v8.2.1-RELEASE // SYSTEM INITIALIZED</div>
        <h1 className="hero-title">
          Absolute Control at the <span className="highlight">Edge.</span>
        </h1>
        <p className="hero-subtitle">
          CommIoT now runs with a real local control plane: authenticated operator sessions, persistent discussion threads, and contribution intake backed by an API instead of static placeholders.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => navigate('/docs/module-01')}>
            INITIALIZE DOCS
          </button>
          <button className="btn-secondary" onClick={() => navigate('/profile')}>
            OPEN AUTH PORTAL
          </button>
        </div>
      </section>

      <section className="telemetry-strip">
        <div className="telemetry-card">
          <span className="telemetry-label">MODULES</span>
          <strong>{stats.docs}</strong>
          <span className="telemetry-footnote">GUIDED UNITS</span>
        </div>
        <div className="telemetry-card">
          <span className="telemetry-label">THREADS</span>
          <strong>{stats.threads}</strong>
          <span className="telemetry-footnote">LIVE ARCHIVE</span>
        </div>
        <div className="telemetry-card">
          <span className="telemetry-label">TUTORIALS</span>
          <strong>{stats.tutorials}</strong>
          <span className="telemetry-footnote">CONTRIBUTIONS</span>
        </div>
        <div className="telemetry-card">
          <span className="telemetry-label">OPERATORS</span>
          <strong>{stats.operators}</strong>
          <span className="telemetry-footnote">REGISTERED USERS</span>
        </div>
      </section>

      <section className="features-section">
        <div className="home-feature-card" onClick={() => navigate('/docs/module-01')}>
          <div className="home-feature-icon">
            <BookOpenIcon size={32} />
          </div>
          <h3 className="home-feature-title">Interactive Documentation</h3>
          <p className="home-feature-desc">
            Follow predefined modules to understand architecture, MQTT telemetry queuing, and RTOS constraints in extreme environments.
          </p>
        </div>

        <div className="home-feature-card" onClick={() => navigate('/tutorials')}>
          <div className="home-feature-icon">
            <UsersIcon size={32} />
          </div>
          <h3 className="home-feature-title">Community Tutorials</h3>
          <p className="home-feature-desc">
            Browse submitted tactics from the backend archive, then add your own verified patterns once you authenticate.
          </p>
        </div>

        <div className="home-feature-card" onClick={() => navigate('/forum')}>
          <div className="home-feature-icon">
            <MessageSquareIcon size={32} />
          </div>
          <h3 className="home-feature-title">Threaded Forums</h3>
          <p className="home-feature-desc">
            Search stored discussions, sort by relevance or date, and publish new threads through the authenticated API.
          </p>
        </div>
      </section>

      <footer style={{ marginTop: 'auto', paddingTop: '4rem', display: 'flex', justifyContent: 'center', fontSize: '0.6rem', fontFamily: 'var(--display)', opacity: 0.4, letterSpacing: '0.1em' }}>
        <span>© COMMIOT SYSTEMS 2026</span>
      </footer>
    </div>
  );
}
