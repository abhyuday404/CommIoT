import React from 'react';

const modules = {
  '/docs/module-01': {
    eyebrow: 'MODULE 01: ARCHITECTURE',
    title: 'The Monolith Architecture:\nIoT Gateways',
    subtitle: 'Implementing pure functionalist design for edge computing nodes. Exploring structural hierarchy of functional components in high-latency environments.',
    specs: [
      { label: 'LATENCY', value: '< 12MS' },
      { label: 'ENCRYPTION', value: 'AES-256' },
      { label: 'PROTOCOL', value: 'MQTT 3.1' }
    ],
    specNote: 'Architecture ensures zero-radius connectivity between nodes.',
    sections: [
      {
        title: '01 Core Connectivity',
        text: 'IoT devices must maintain a persistent, low-overhead state. We eliminate the need for redundant handshakes. Form follows function: the data structure dictates the packet size.',
        code: '01 connect_gateway({\n02   id: "MONOLITH_NODE_X",\n03   protocol: "MQTT_SECURE",\n04   retention: true\n05 });\n\n06 // Initialize data stream\n07 stream.initiate();',
        features: [
          { title: 'Edge Optimization', desc: 'Reduced instruction sets for specialized IoT processors.' },
          { title: 'Obsidian Security', desc: 'Hardened kernels with absolute zero-trust policies.' }
        ]
      },
      {
        title: '02 Data Persistence',
        text: 'The monolith stores data in structural silos. Each silo is immutable, ensuring that state history is never overwritten, only appended. This prevents data corruption at the hardware level.',
        levels: [
          { label: 'LEVEL 01', desc: 'L1 Cache synchronization for real-time telemetry.', color: 'var(--primary)' },
          { label: 'LEVEL 02', desc: 'Cold storage for historical analytic processing.', color: 'var(--secondary)' },
          { label: 'LEVEL 03', desc: 'Off-site redundancy across distributed ledgers.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-02': {
    eyebrow: 'MODULE 02: CONNECTIVITY',
    title: 'Telemetry Queuing:\nMessage Brokers',
    subtitle: 'Navigating high-frequency data pipelines using MQTT. Exploring topic hierarchies, Quality of Service (QoS) levels, and persistent sessions.',
    specs: [
      { label: 'PROTOCOL', value: 'MQTT 5.0' },
      { label: 'TOPICS', value: 'WILDCARD (+/#)' },
      { label: 'PORT', value: '8883 (TLS)' }
    ],
    specNote: 'Brokers manage concurrent pub/sub structures at scale.',
    sections: [
      {
        title: '01 The Pub/Sub Model',
        text: 'MQTT decouples the sender (publisher) from the receiver (subscriber). This allows edge devices to push telemetry asynchronously without waiting for backend resolution.',
        code: '01 mqtt.publish({\n02   topic: "factory/line1/temp",\n03   payload: JSON.stringify({ t: 24.5 }),\n04   qos: 1,\n05   retain: false\n06 });',
        features: [
          { title: 'Last Will & Testament', desc: 'Graceful failure reporting when a node abruptly disconnects.' },
          { title: 'Persistent Sessions', desc: 'Queuing missed messages for devices that sleep to save power.' }
        ]
      },
      {
        title: '02 Topic Architecture',
        text: 'Design topics hierarchically to allow efficient wildcard subscriptions. Example: sensor data separated by geographic location and unit ID.',
        levels: [
          { label: 'QoS 0', desc: 'At most once. "Fire and forget" for redundant readings.', color: 'var(--primary)' },
          { label: 'QoS 1', desc: 'At least once. Guaranteed delivery, requires acknowledgement.', color: 'var(--secondary)' },
          { label: 'QoS 2', desc: 'Exactly once. Highest overhead, used for critical commands.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-03': {
    eyebrow: 'MODULE 03: SECURITY',
    title: 'Obsidian Security:\nZero-Trust Edges',
    subtitle: 'Hardened kernels and absolute zero-trust policies for embedded systems. Implementing AES-GCM and Elliptic Curve Cryptography.',
    specs: [
      { label: 'CIPHER', value: 'AES-256-GCM' },
      { label: 'HANDSHAKE', value: 'TLS 1.3' },
      { label: 'IDENTITY', value: 'X.509 CERTS' }
    ],
    specNote: 'Assumes the local network is inherently compromised.',
    sections: [
      {
        title: '01 Mutual Authentication',
        text: 'Unlike standard web traffic where only the server is authenticated, edge devices must present client certificates. No connection is trusted by default.',
        code: '01 init_tls_context({\n02   ca_path: "/certs/root.pem",\n03   cert_path: "/certs/device.crt",\n04   key_path: "/certs/private.key",\n05   verify_peer: true\n06 });',
        features: [
          { title: 'Secure Boot', desc: 'Cryptographically verifying OS images before execution.' },
          { title: 'Hardware Crypto', desc: 'Using dedicated ATECC608 secure elements for key storage.' }
        ]
      },
      {
        title: '02 Over The Air Updates',
        text: 'Firmware updates must be signed and verified before being flashed to ROM. Dual-bank memory allows rolling back if an update fails validation.',
        levels: [
          { label: 'PHASE 1', desc: 'Download encrypted Delta-Patch.', color: 'var(--primary)' },
          { label: 'PHASE 2', desc: 'Verify SHA-256 signature against root public key.', color: 'var(--secondary)' },
          { label: 'PHASE 3', desc: 'Swap memory banks and reset.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-04': {
    eyebrow: 'MODULE 04: RTOS',
    title: 'Kernel Scheduling:\nLatency Constraints',
    subtitle: 'Mastering task scheduling algorithms, hardware interrupt vectors, and manual memory allocation in resource-constrained environments.',
    specs: [
      { label: 'OS CORE', value: 'FREERTOS' },
      { label: 'SCHEDULING', value: 'PREEMPTIVE' },
      { label: 'MAX HEAP', value: '64KB' }
    ],
    specNote: 'Strict deterministic timing for hardware operations.',
    sections: [
      {
        title: '01 Preemptive Multitasking',
        text: 'An RTOS divides processing time into "ticks". High priority tasks (like sensor polling) can preempt lower priority tasks (like Wi-Fi syncing).',
        code: '01 xTaskCreate(\n02   vSensorTask,      // Function\n03   "SensorRead",     // Name\n04   256,              // Stack Size\n05   NULL,             // Parameters\n06   PRIORITY_HIGH,    // Priority Level\n07   &xSensorHandle    // Handle\n08 );',
        features: [
          { title: 'Interrupt Service', desc: 'ISRs must be brief; heavy lifting is deferred to tasks.' },
          { title: 'Mutex Locks', desc: 'Preventing race conditions on shared I2C buses.' }
        ]
      },
      {
        title: '02 Memory Management',
        text: 'Without a Memory Management Unit (MMU), edge devices suffer from heap fragmentation. Developers must pre-allocate pools during initialization.',
        levels: [
          { label: 'STACK', desc: 'Statically allocated arrays for deterministic lifetimes.', color: 'var(--primary)' },
          { label: 'HEAP', desc: 'Used exclusively during boot sequence.', color: 'var(--secondary)' },
          { label: 'DMA', desc: 'Direct Memory Access for peripheral offloading.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-05': {
    eyebrow: 'MODULE 05: TOPOLOGY',
    title: 'Global Mesh Network:\nCluster Routing',
    subtitle: 'Implementing self-healing network structures utilizing Zigbee and Thread protocols to ensure connectivity despite node failure.',
    specs: [
      { label: 'TOPOLOGY', value: 'MESH' },
      { label: 'PHY LAYER', value: '802.15.4' },
      { label: 'ROUTING', value: 'DYNAMIC' }
    ],
    specNote: 'Data travels multiple hops to reach the edge gateway.',
    sections: [
      {
        title: '01 Decentralized Routing',
        text: 'In a mesh network, every mains-powered node acts as a router. If a path is blocked or a node loses power, the network dynamically recalculates the shortest path.',
        code: '01 const network = new MeshCluster();\n02 \n03 network.on("node_lost", (nodeId) => {\n04   console.log("Node failure:", nodeId);\n05   network.recalculateRoutingTable();\n06 });',
        features: [
          { title: 'Sleepy End Devices', desc: 'Battery nodes that wake up only to transmit.' },
          { title: 'Coordinators', desc: 'The trust center managing encryption keys for the PAN.' }
        ]
      },
      {
        title: '02 RF Penetration',
        text: 'Balancing frequency and bitrate. Sub-GHz bands (like LoRa at 915MHz) penetrate concrete walls but carry very low bandwidth compared to 2.4GHz.',
        levels: [
          { label: 'LORA', desc: '10+ Kilometers, Bytes per second, Deep penetration.', color: 'var(--primary)' },
          { label: 'ZIGBEE', desc: '10-100 Meters, Kilobytes/sec, Node-hopping.', color: 'var(--secondary)' },
          { label: 'WIFI', desc: '50 Meters, Megabytes/sec, High energy draw.', color: 'var(--border-strong)' }
        ]
      }
    ]
  }
};

export function DocsPage({ path, navigate }) {
  // Default to module 01 if path is just '/docs' or unknown
  const activePath = modules[path] ? path : '/docs/module-01';
  const data = modules[activePath];
  const modIndex = parseInt(activePath.split('-')[1] || '01');
  const nextPath = modIndex < 5 ? `/docs/module-0${modIndex + 1}` : '/profile';
  const isEnd = modIndex === 5;

  return (
    <div className="main-content">
      <header className="page-header">
        <div className="page-eyebrow">{data.eyebrow}</div>
        <h1 className="page-title">{data.title.split('\n').map((line, i) => <React.Fragment key={i}>{line}{i === 0 && <br/>}</React.Fragment>)}</h1>
        <p className="page-subtitle">
          {data.subtitle}
        </p>
      </header>

      <section className="grid-layout">
        <div className="col-12 lg-col-3">
          <div style={{ position: 'sticky', top: '8rem' }}>
            <div className="page-eyebrow" style={{ marginBottom: '1rem', letterSpacing: '0.1em' }}>SPECIFICATIONS</div>
            <ul className="spec-list">
              {data.specs.map((s, i) => (
                <li key={i} className="spec-item"><span className="label">{s.label}</span><span>{s.value}</span></li>
              ))}
            </ul>
            <div className="bg-low" style={{ padding: '1.5rem', marginTop: '2rem' }}>
              <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>{data.specNote}</p>
            </div>
          </div>
        </div>

        <div className="col-12 lg-col-9">
          {data.sections.map((section, idx) => (
            <React.Fragment key={idx}>
              <div className="content-block mt-4">
                <h2 className="content-title">{section.title}</h2>
                <p className="content-text">{section.text}</p>
                
                {section.code && (
                  <div className="code-block">
                    <code>
                      {section.code.split('\n').map((line, clIdx) => (
                        <React.Fragment key={clIdx}>
                          {/* Very simple manual display without span mapping to avoid complex parsing */}
                          {line}<br/>
                        </React.Fragment>
                      ))}
                    </code>
                  </div>
                )}
              </div>

              {section.features && (
                <div className="feature-grid">
                  {section.features.map((f, i) => (
                    <div className={`feature-card ${i === 0 ? 'bg-low' : 'bg-high'}`} key={i}>
                      <h3 className="feature-title">{f.title}</h3>
                      <p className="feature-desc">{f.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {section.levels && (
                <div className="feature-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '2rem' }}>
                  {section.levels.map((lvl, i) => (
                    <div key={i}>
                      <div style={{ height: '4px', backgroundColor: lvl.color, marginBottom: '1rem' }}></div>
                      <h5 style={{ fontFamily: 'var(--display)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>{lvl.label}</h5>
                      <p style={{ fontSize: '0.75rem', opacity: 0.7 }}>{lvl.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </React.Fragment>
          ))}

          <div className="bg-low" style={{ padding: '2.5rem', marginBottom: '4rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <h3 className="content-title">{isEnd ? 'Sequence Complete' : 'Continue Sequence'}</h3>
            <p className="content-text" style={{ marginBottom: '2rem' }}>
              {isEnd 
                ? 'You have completed the core technical track. Verify telemetry in your profile.' 
                : 'Proceed to the next module to initialize new concepts.'}
            </p>
            <button className="cta-button" onClick={() => navigate(nextPath)}>
              {isEnd ? 'END CURRICULUM' : 'INITIALIZE NEXT'}
            </button>
          </div>
        </div>
      </section>
      
      <footer style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', fontFamily: 'var(--display)', opacity: 0.6, letterSpacing: '0.1em' }}>
        <span>© COMMIOT SYSTEMS 2024</span>
        <span>BUILD: 8.2.1-RELEASE</span>
      </footer>
    </div>
  );
}
