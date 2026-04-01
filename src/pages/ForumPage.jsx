import React from 'react';

export function ForumPage() {
  return (
    <div className="main-content">
      <header className="page-header">
        <p className="page-eyebrow">ARCHIVE_MANIFEST_2024</p>
        <h1 className="page-title">COMMUNITY ARCHIVE <span className="text-secondary">(DARK)</span></h1>
        <p className="page-subtitle" style={{ marginTop: '2rem' }}>
          The collective technical intelligence of the CommIoT ecosystem. Minimal. Efficient. Absolute. Search through filtered repositories of specialized hardware knowledge.
        </p>
      </header>

      <div className="grid-layout" style={{ alignItems: 'flex-end', marginBottom: '4rem' }}>
        <div className="col-12 lg-col-8">
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 0, opacity: 0.5 }}>\O/</span>
            <input type="text" placeholder="FILTER BY STRING OR HARDWARE ID"
              style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '2px solid var(--border-strong)', padding: '1rem 1rem 1rem 2.5rem', color: 'white', fontFamily: 'var(--display)', letterSpacing: '0.1em', fontSize: '0.75rem', outline: 'none' }} />
          </div>
        </div>
        <div className="col-12 lg-col-4" style={{ display: 'flex', gap: '2rem', justifyContent: 'flex-end' }}>
          <button style={{ fontFamily: 'var(--display)', fontSize: '0.6rem', color: 'var(--text)', background: 'none', border: 'none', letterSpacing: '0.1em', cursor: 'pointer' }}>SORT_BY_DATE</button>
          <button style={{ fontFamily: 'var(--display)', fontSize: '0.6rem', color: 'var(--text)', background: 'none', border: 'none', letterSpacing: '0.1em', cursor: 'pointer' }}>SORT_BY_RELEVANCE</button>
        </div>
      </div>

      <section className="flex-col gap-2">
        <div>
          <h2 className="section-marker">01 // HARDWARE_INTERFACING</h2>
          <div className="thread-list">
            <div className="thread-item">
              <div>
                <h3 className="thread-title">Optimizing SPI clock speeds for ultra-low power ESP32-C3 sensors</h3>
                <div className="thread-meta">
                  <span>USER: K_ALEXANDER</span>
                  <span>REPLIES: 42</span>
                  <span>STATUS: RESOLVED</span>
                </div>
              </div>
              <span className="thread-date">24_OCT_2024</span>
            </div>
            <div className="thread-item">
              <div>
                <h3 className="thread-title">DMA Transfer latency in STM32H7 series: A deep dive into memory contention</h3>
                <div className="thread-meta">
                  <span>USER: M_VOID</span>
                  <span>REPLIES: 156</span>
                  <span>STATUS: ARCHIVED</span>
                </div>
              </div>
              <span className="thread-date">20_OCT_2024</span>
            </div>
            <div className="thread-item">
              <div>
                <h3 className="thread-title">Custom bootloader design for encrypted OTA firmware updates</h3>
                <div className="thread-meta">
                  <span>USER: SIGMA_9</span>
                  <span>REPLIES: 89</span>
                  <span>STATUS: ACTIVE</span>
                </div>
              </div>
              <span className="thread-date">18_OCT_2024</span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <h2 className="section-marker">02 // CONNECTIVITY_PROTOCOLS</h2>
          <div className="thread-list">
            <div className="thread-item">
              <div>
                <h3 className="thread-title">LoRaWAN vs NB-IoT: Scalability benchmarks for metropolitan smart grids</h3>
                <div className="thread-meta">
                  <span>USER: GRID_TECH</span>
                  <span>REPLIES: 211</span>
                  <span>STATUS: TRENDING</span>
                </div>
              </div>
              <span className="thread-date">15_OCT_2024</span>
            </div>
            <div className="thread-item">
              <div>
                <h3 className="thread-title">MQTT 5.0 Shared Subscriptions in high-throughput data pipelines</h3>
                <div className="thread-meta">
                  <span>USER: PROTO_J</span>
                  <span>REPLIES: 34</span>
                  <span>STATUS: RESOLVED</span>
                </div>
              </div>
              <span className="thread-date">12_OCT_2024</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
