import React from 'react';

import {
  Mod01Schematic, Mod02Schematic, Mod03Schematic, Mod04Schematic, Mod05Schematic,
  Mod06Schematic, Mod07Schematic, Mod08Schematic, Mod09Schematic, Mod10Schematic
} from '../components/DocsSchematics';

const modules = {
  '/docs/module-01': {
    eyebrow: 'MODULE 01: FOUNDATIONS',
    title: 'Introduction to IoT:\nThe ESP32 Platform',
    subtitle: 'Understanding the Internet of Things ecosystem and exploring the architecture of the ESP32 dual-core microcontroller.',
    specs: [
      { label: 'CPU', value: 'Xtensa Dual-Core 32-bit' },
      { label: 'CLOCK', value: '160 - 240 MHz' },
      { label: 'SRAM', value: '520 KB' },
      { label: 'FLASH', value: '4 MB (Typical)' }
    ],
    schematic: Mod01Schematic,
    specNote: 'The ESP32 is an industry standard due to built-in Wi-Fi and Bluetooth.',
    sections: [
      {
        title: '01 The Internet of Things',
        text: 'IoT refers to the network of physical objects embedded with sensors, software, and technologies for the purpose of connecting and exchanging data with other devices and systems over the internet. These range from ordinary household objects to sophisticated industrial tools.',
        code: 'void setup() {\n  // Serial monitoring for debugging\n  Serial.begin(115200);\n  Serial.println("ESP32 Initialized.");\n}\n\nvoid loop() {\n  // Core logic runs here\n}',
        features: [
          { title: 'Edge Devices', desc: 'Microcontrollers that interact directly with the physical world.' },
          { title: 'Gateways', desc: 'Intermediary devices that bridges edge nodes to the cloud.' }
        ]
      },
      {
        title: '02 Why the ESP32?',
        text: 'Unlike the classic Arduino Uno, the ESP32 is a powerhouse. It operates at 3.3V (not 5V) and features a dual-core processor. One core can handle your application code while the other flawlessly manages the Wi-Fi stack in the background.',
        levels: [
          { label: 'GPIO', desc: 'General Purpose Input/Output pins for sensors.', color: 'var(--primary)' },
          { label: 'WI-FI', desc: '802.11 b/g/n embedded networking capability.', color: 'var(--secondary)' },
          { label: 'BLE', desc: 'Bluetooth Low Energy for local communication.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-02': {
    eyebrow: 'MODULE 02: HARDWARE',
    title: 'Electronics Basics:\nCircuits & Ohm\'s Law',
    subtitle: 'Mastering the physical layer. Understanding voltage, current, resistance, and how to safely prototype components on a breadboard.',
    specs: [
      { label: 'VOLTAGE (V)', value: 'Volts (Potential)' },
      { label: 'CURRENT (I)', value: 'Amperes (Flow)' },
      { label: 'RESISTANCE (R)', value: 'Ohms (Friction)' }
    ],
    schematic: Mod02Schematic,
    specNote: 'V = I × R (Ohm\'s Law) is the foundation of hardware design.',
    sections: [
      {
        title: '01 Exploring the Breadboard',
        text: 'Breadboards allow you to build circuits without soldering. The long rails on the sides are for Power (Red) and Ground (Blue/Black). The center rows connect horizontally to bridge components together.',
        code: '// Example: Calculating resistor for an LED\n// V_source = 3.3V (ESP32)\n// V_led = 2.0V (Red LED voltage drop)\n// I_led = 0.02A (20mA desired current)\n\n// R = (V_source - V_led) / I_led\n// R = (3.3 - 2.0) / 0.02 = 65 Ohms\n// *We use a standard 220 Ohm resistor to be safe.',
        features: [
          { title: 'Short Circuits', desc: 'Never connect Power directly to Ground. This will destroy the board.' },
          { title: 'Current Limiting', desc: 'LEDs will draw infinite current and burn out without a resistor.' }
        ]
      },
      {
        title: '02 Hands-On: LED Circuit',
        text: 'To light an LED safely, we must step down the 3.3V coming from the ESP32 using a resistor. This creates a simple voltage divider circuit.',
        levels: [
          { label: 'PART 1', desc: 'Connect ESP32 (3V3) to breadboard red power rail.', color: 'var(--primary)' },
          { label: 'PART 2', desc: 'Connect ESP32 (GND) to breadboard blue ground rail.', color: 'var(--secondary)' },
          { label: 'PART 3', desc: 'Bridge power to LED anode (long leg), cathode through 220Ω resistor to ground.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-03': {
    eyebrow: 'MODULE 03: I/O',
    title: 'Digital I/O:\nBlink and Buttons',
    subtitle: 'Interacting with digital states (HIGH/LOW). Using GPIO pins to control outputs (LEDs) and read inputs (Push-buttons).',
    specs: [
      { label: 'DIGITAL HIGH', value: '3.3 Volts (ESP32)' },
      { label: 'DIGITAL LOW', value: '0.0 Volts (GND)' },
      { label: 'PIN MODES', value: 'INPUT / OUTPUT' }
    ],
    schematic: Mod03Schematic,
    specNote: 'ESP32 pins are completely untolerant to 5V inputs.',
    sections: [
      {
        title: '01 Digital Outputs',
        text: 'Microcontrollers think in binary: 1s and 0s. A digital output pin can either be driven HIGH (connecting it to 3.3V internally) or LOW (connecting it to Ground internally).',
        code: 'const int ledPin = 2; // Onboard LED\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(ledPin, HIGH); // Turn ON\n  delay(1000);                // Wait 1s\n  digitalWrite(ledPin, LOW);  // Turn OFF\n  delay(1000);                // Wait 1s\n}',
        features: [
          { title: 'Sink vs Source', desc: 'Pins can "source" current to light an LED, or "sink" current to ground.' },
          { title: 'Max Current', desc: 'An ESP32 GPIO pin can safely source about 12mA. Do not power heavy loads.' }
        ]
      },
      {
        title: '02 Digital Inputs & Debouncing',
        text: 'When reading a button, the connection physically bounces microscopically. This causes multiple signals for a single press. We must "debounce" the signal using code or a capacitor.',
        levels: [
          { label: 'PULL-UP', desc: 'Pin is HIGH by default, goes LOW when button is pressed.', color: 'var(--primary)' },
          { label: 'PULL-DOWN', desc: 'Pin is LOW by default, goes HIGH when button is pressed.', color: 'var(--secondary)' },
          { label: 'INTERNAL', desc: 'ESP32 has built-in pull-up resistors (INPUT_PULLUP).', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-04': {
    eyebrow: 'MODULE 04: ADC/PWM',
    title: 'Analog & PWM:\nFading and Reading',
    subtitle: 'Bridging the Continuous to the Discrete. Using Analog-to-Digital converters (ADC) and Pulse Width Modulation (PWM).',
    specs: [
      { label: 'ADC RESOLUTION', value: '12-bit (0-4095)' },
      { label: 'PWM FREQUENCY', value: 'Configurable (Hz)' },
      { label: 'PWM CHANNELS', value: '16 Independent' }
    ],
    schematic: Mod04Schematic,
    specNote: 'ESP32 ADC is non-linear at the edges (near 0V and 3.3V).',
    sections: [
      {
        title: '01 Analog to Digital Converter (ADC)',
        text: 'The physical world isn\'t binary; temperature and light change on a continuous spectrum. An ADC converts a continuous voltage (0 to 3.3V) into a number the microcontroller understands (0 to 4095).',
        code: 'const int potPin = 34; // Analog capable pin\n\nvoid setup() {\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  int val = analogRead(potPin);\n  float volts = (val / 4095.0) * 3.3;\n  Serial.printf("Raw: %d, Volts: %.2f\\n", val, volts);\n  delay(500);\n}',
        features: [
          { title: 'Potentiometers', desc: 'Variable resistors that output an analog voltage based on knob rotation.' },
          { title: 'Attenuation', desc: 'ESP32 requires setting attenuation to read voltages up to 3.3V.' }
        ]
      },
      {
        title: '02 Pulse Width Modulation (PWM)',
        text: 'Microcontrollers cannot output a purely analog voltage. To "dim" an LED, we rapidly switch the pin HIGH and LOW using PWM. The ratio of HIGH time (Duty Cycle) creates an average target voltage.',
        levels: [
          { label: '0% DUTY', desc: 'Pin is always LOW. LED is off.', color: 'var(--primary)' },
          { label: '50% DUTY', desc: 'Pin is HIGH half the time. LED is at half brightness.', color: 'var(--secondary)' },
          { label: '100% DUTY', desc: 'Pin is always HIGH. LED is at full brightness.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-05': {
    eyebrow: 'MODULE 05: SENSORS',
    title: 'Environment Sensing:\nReading the World',
    subtitle: 'Interfacing with complex sensors using digital protocols like I2C, SPI, and One-Wire to gather environmental telemetry.',
    specs: [
      { label: 'I2C PINS', value: 'SDA (21), SCL (22)' },
      { label: 'SPI PINS', value: 'MOSI, MISO, SCK, CS' },
      { label: 'ONE-WIRE', value: 'Any Digital GPIO' }
    ],
    schematic: Mod05Schematic,
    specNote: 'Sensors possess their own onboard microchips for calibration.',
    sections: [
      {
        title: '01 Digital Sensor Protocols',
        text: 'Unlike simple analog sensors, advanced sensors output digital data packets. For example, a DHT22 humidity sensor calculates the readings internally and transmits a 40-bit frame over a single wire.',
        code: '#include "DHT.h"\n\n#define DHTPIN 4\n#define DHTTYPE DHT22\n\nDHT dht(DHTPIN, DHTTYPE);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\n\nvoid loop() {\n  float temp = dht.readTemperature();\n  float hum = dht.readHumidity();\n  Serial.printf("T: %.1fC, H: %.1f%%\\n", temp, hum);\n  delay(2000);\n}',
        features: [
          { title: 'The I2C Bus', desc: 'Allows connecting 100+ sensors to just 2 pins (SDA/SCL) using device addresses.' },
          { title: 'Polling Rates', desc: 'The DHT22 is slow; reading it more than once every 2 seconds will crash it.' }
        ]
      },
      {
        title: '02 Common IoT Sensors',
        text: 'Building an IoT toolkit requires familiarity with standard sensing components. Different sensors require different code libraries.',
        levels: [
          { label: 'ENVIRONMENT', desc: 'BME280 (Temp/Humid/Pressure) via I2C.', color: 'var(--primary)' },
          { label: 'MOTION', desc: 'HC-SR501 PIR sensor via simple digital HIGH signal.', color: 'var(--secondary)' },
          { label: 'LIGHT', desc: 'BH1750 Lux sensor via I2C for accurate luminance.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-06': {
    eyebrow: 'MODULE 06: ACTUATORS',
    title: 'Actuation:\nControlling the World',
    subtitle: 'Using relays, transistors, and motor drivers to safely control high-power devices from a low-power microcontroller.',
    specs: [
      { label: 'ESP32 MAX OUT', value: '3.3V, 12mA' },
      { label: 'RELAY ISOLATION', value: 'Optocoupler' },
      { label: 'FLYBACK', value: 'Required for Motors' }
    ],
    schematic: Mod06Schematic,
    specNote: 'Warning: Dealing with Mains AC power can be fatal.',
    sections: [
      {
        title: '01 Relays: The Robotic Switch',
        text: 'The ESP32 outputs 3.3V. It cannot power a 12V motor or a 120V lamp. A relay is an electromechanical switch; the ESP32’s 3.3V powers a magnet that physically snaps a larger metal switch closed.',
        code: 'const int relayPin = 12;\n\nvoid setup() {\n  // Most relay modules are Active LOW\n  // Which means LOW turns them ON.\n  pinMode(relayPin, OUTPUT);\n  digitalWrite(relayPin, HIGH); // Start OFF\n}\n\nvoid toggleAC() {\n  digitalWrite(relayPin, LOW);  // Turn ON\n  delay(5000);\n  digitalWrite(relayPin, HIGH); // Turn OFF\n}',
        features: [
          { title: 'Galvanic Isolation', desc: 'Optocouplers on relay modules ensure high AC voltage cannot jump back to the ESP32.' },
          { title: 'Normally Open (NO)', desc: 'The load is OFF by default. Fails safe.' }
        ]
      },
      {
        title: '02 Solid State Controls',
        text: 'Mechanical relays wear out and click loudly. For fast PWM switching (like dimming heavy LED strips or controlling DC motors), solid state controls are required.',
        levels: [
          { label: 'MOSFETS', desc: 'Electronic switches perfect for high-speed DC dimming.', color: 'var(--primary)' },
          { label: 'SERVOS', desc: 'Motors providing precise angular rotation via PWM signals.', color: 'var(--secondary)' },
          { label: 'H-BRIDGES', desc: 'Motor drivers that allow reversing the direction of a DC motor.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-07': {
    eyebrow: 'MODULE 07: CONNECTIVITY',
    title: 'Wi-Fi & Networking:\nThe Local Web',
    subtitle: 'Bringing the "Internet" into IoT. Connecting the ESP32 to Wi-Fi networks and hosting embedded web servers.',
    specs: [
      { label: 'PROTOCOL', value: '802.11 b/g/n (2.4GHz)' },
      { label: 'IP ASSIGNMENT', value: 'DHCP or Static TCP/IP' },
      { label: 'WEB SERVER', value: 'Asynchronous HTTP' }
    ],
    schematic: Mod07Schematic,
    specNote: 'The ESP32 does not support 5GHz Wi-Fi networks.',
    sections: [
      {
        title: '01 Connecting to Wi-Fi',
        text: 'The ESP32 operates as a Station (connecting to your router). Getting online requires passing your SSID and Password to the FreeRTOS Wi-Fi stack.',
        code: '#include <WiFi.h>\n\nconst char* ssid = "YOUR_WIFI_NAME";\nconst char* pw = "YOUR_WIFI_PASS";\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(ssid, pw);\n  \n  while (WiFi.status() != WL_CONNECTED) {\n    delay(500); Serial.print(".");\n  }\n  Serial.println("\\nIP: " + WiFi.localIP().toString());\n}',
        features: [
          { title: 'Access Point (AP)', desc: 'The ESP32 can also act as its own router, allowing phones to connect directly to it.' },
          { title: 'mDNS (Bonjour)', desc: 'Allows accessing the ESP32 via a name like `http://mydevice.local` instead of an IP.' }
        ]
      },
      {
        title: '02 Embedded Web Servers',
        text: 'Once online, the ESP32 can host HTML/JS files to create web dashboards directly on the chip. Mobile devices on the same network can navigate to the IP to view sensor data.',
        levels: [
          { label: 'HTTP GET', desc: 'Used when the browser is requesting data (e.g. "What is the temp?").', color: 'var(--primary)' },
          { label: 'HTTP POST', desc: 'Used when submitting data to the board (e.g. "Turn on Relay 1").', color: 'var(--secondary)' },
          { label: 'WEBSOCKETS', desc: 'Persistent, 2-way connection for instant real-time telemetry updates.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-08': {
    eyebrow: 'MODULE 08: PROTOCOLS',
    title: 'MQTT Queuing:\nThe IoT Standard',
    subtitle: 'Moving beyond HTTP overhead. Mastering the Machine-to-Machine publish/subscribe protocol designed for low bandwidth.',
    specs: [
      { label: 'PROTOCOL', value: 'MQTT 3.1.1 or 5.0' },
      { label: 'PORT', value: '1883 (TCP) / 8883 (TLS)' },
      { label: 'MODEL', value: 'Publish / Subscribe' }
    ],
    schematic: Mod08Schematic,
    specNote: 'HTTP requires heavy headers. MQTT payloads can be just 2 bytes.',
    sections: [
      {
        title: '01 The Broker Architecture',
        text: 'In HTTP, the client asks a server for data. In MQTT, the device (Publisher) pushes data to a central Broker. Any other device (Subscriber) that cares about that topic automatically receives the data.',
        code: '#include <PubSubClient.h>\n// Assuming WiFiClient and PubSubClient are initialized\n\nvoid reconnect() {\n  while (!client.connected()) {\n    if (client.connect("ESP32Client")) {\n      client.subscribe("home/livingroom/cmd/#");\n    } else {\n      delay(5000);\n    }\n  }\n}\n\n// Publish sensor data\nclient.publish("home/livingroom/temp", "24.5");',
        features: [
          { title: 'Topic Trees', desc: 'Topics act like file paths: `building/floor1/room2/temperature`.' },
          { title: 'Wildcards', desc: 'Subscribe to `building/+/room2/#` to see data from multiple floors simultaneously.' }
        ]
      },
      {
        title: '02 Quality of Service (QoS)',
        text: 'MQTT provides robust guarantees when dealing with unstable cellular or edge networks where data packets might drop.',
        levels: [
          { label: 'QoS 0: AT MOST ONCE', desc: 'Fire and forget. Fastest, but data might be lost. Best for rapid sensors.', color: 'var(--primary)' },
          { label: 'QoS 1: AT LEAST ONCE', desc: 'Guaranteed delivery, but might arrive twice. Broker sends an ACK.', color: 'var(--secondary)' },
          { label: 'LAST WILL', desc: 'The broker notifies subscribers if a device unexpectedly dies.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-09': {
    eyebrow: 'MODULE 09: THE CLOUD',
    title: 'Cloud Integration:\nDashboards & Data',
    subtitle: 'Connecting the ESP32 to global cloud infrastructure. Sending telemetry to AWS IoT, ThingSpeak, and Data Visualization.',
    specs: [
      { label: 'SECURITY', value: 'TLS 1.2 / X.509 Certs' },
      { label: 'PAYLOAD', value: 'Minified JSON' },
      { label: 'PLATFORM', value: 'AWS / Adafruit / GCP' }
    ],
    schematic: Mod09Schematic,
    specNote: 'The \'S\' in IoT stands for Security. Use TLS connections.',
    sections: [
      {
        title: '01 Telemetry Ingestion',
        text: 'To monitor a device from anywhere in the world, the device must push data beyond the local network up to a Cloud ingestion endpoint using encrypted MQTT over TLS.',
        code: 'String buildJsonPayload(float temp, float hum) {\n  // Manual, lightweight JSON creation\n  String payload = "{";\n  payload += "\\"device\\":\\"ESP32_NODE_01\\",";\n  payload += "\\"temperature\\":" + String(temp) + ",";\n  payload += "\\"humidity\\":" + String(hum);\n  payload += "}";\n  return payload;\n}\n\n// Expected Output: {"device":"ESP32_NODE_01","temperature":24.5,"humidity":45.2}',
        features: [
          { title: 'JSON Structure', desc: 'JavaScript Object Notation is the universal language for IoT cloud data.' },
          { title: 'Time Series Databases', desc: 'Cloud data is usually stored in TSDBs optimized for timestamped sensor logs.' }
        ]
      },
      {
        title: '02 Actionable Insights',
        text: 'Collecting data is pointless without acting upon it. Cloud providers offer serverless functions to process incoming IoT data.',
        levels: [
          { label: 'DASHBOARDS', desc: 'Visualizing historical trends via line charts and gauges.', color: 'var(--primary)' },
          { label: 'RULES ENGINES', desc: 'If Temp > 30C, trigger an SMS through Twilio or AWS SNS.', color: 'var(--secondary)' },
          { label: 'DIGITAL TWINS', desc: 'A virtual cloud representation of the physical hardware state.', color: 'var(--border-strong)' }
        ]
      }
    ]
  },
  '/docs/module-10': {
    eyebrow: 'MODULE 10: CAPSTONE',
    title: 'Final Project:\nSmart Environment Node',
    subtitle: 'Bringing it all together. Design, wire, and write code for an end-to-end IoT sensor node that pushes data to a cloud dashboard.',
    specs: [
      { label: 'MCU', value: 'ESP32' },
      { label: 'SENSORS', value: 'DHT22, LDR' },
      { label: 'ACTUATORS', value: 'Relay, OLED' }
    ],
    schematic: Mod10Schematic,
    specNote: 'A true IoT engineer understands full-stack architecture.',
    sections: [
      {
        title: '01 System Architecture',
        text: 'The capstone project acts as a complete Smart Home/Agriculture node. It reads local environmental conditions, displays them on an OLED screen, triggers a fan relay locally, and pushes data to the cloud.',
        code: '// Capstone Core Loop Structure\nvoid loop() {\n  // 1. Read Sensors (DHT22, LDR)\n  pollSensors();\n  \n  // 2. Update Local OLED Display\n  updateDisplay();\n  \n  // 3. Evaluate Rule (Temp > 25C ? Fan ON)\n  evaluateLocalRules();\n  \n  // 4. Publish to Cloud every 60s\n  if (millis() - lastSync > 60000) {\n    publishTelemetry();\n    lastSync = millis();\n  }\n  \n  // 5. Keep MQTT connection alive\n  client.loop();\n}',
        features: [
          { title: 'Non-Blocking Code', desc: 'Avoiding delay() at all costs using millis() to keep the web stack responsive.' },
          { title: 'Over The Air (OTA)', desc: 'Updating firmware wirelessly via Wi-Fi once the hardware is deployed.' }
        ]
      },
      {
        title: '02 Hardware Assembly Instructions',
        text: 'Follow the provided schematic to assemble the physical hardware on your breadboard before flashing the master code.',
        levels: [
          { label: 'STEP 1: POWER', desc: 'Establish 3.3V and GND rails. Connect ESP32 power pins.', color: 'var(--primary)' },
          { label: 'STEP 2: I2C BUS', desc: 'Connect OLED Screen to GPIO 21 (SDA) and 22 (SCL).', color: 'var(--secondary)' },
          { label: 'STEP 3: SIGNAL PINS', desc: 'Wire DHT22 to GPIO 4, LDR via resistor to GPIO 34 (ADC1), and Relay to GPIO 12.', color: 'var(--border-strong)' }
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
  const nextPath = modIndex < 10 ? `/docs/module-${(modIndex + 1).toString().padStart(2, '0')}` : '/profile';
  const isEnd = modIndex === 10;
  
  const Schematic = data.schematic;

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
          
          {Schematic && (
             <div className="content-block" style={{ marginBottom: '4rem' }}>
                <Schematic />
             </div>
          )}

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
            <h3 className="content-title">{isEnd ? 'Curriculum Complete' : 'Continue Sequence'}</h3>
            <p className="content-text" style={{ marginBottom: '2rem' }}>
              {isEnd 
                ? 'You have completed the core IoT starter guide. Check your profile to view your progress.' 
                : 'Proceed to the next module to initialize new concepts.'}
            </p>
            <button className="cta-button" onClick={() => navigate(nextPath)}>
              {isEnd ? 'VIEW PROFILE' : 'INITIALIZE NEXT'}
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
