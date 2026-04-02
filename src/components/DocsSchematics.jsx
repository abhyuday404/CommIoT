import React from 'react';

// Common wrapper for styling consistency
const SchematicWrapper = ({ children, title, viewBox = "0 0 800 500" }) => (
  <div className="schematic-container">
    <div className="schematic-header">
      <span className="schematic-title">{title}</span>
    </div>
    <div className="schematic-body">
      <svg viewBox={viewBox} xmlns="http://www.w3.org/2000/svg" className="schematic-svg">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
          </pattern>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
          </marker>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {children}
      </svg>
    </div>
  </div>
);

// Module 01: ESP32 Pinout Overview
export const Mod01Schematic = () => (
  <SchematicWrapper title="ESP32 DEVKIT V1 ARCHITECTURE">
    {/* Microcontroller Body */}
    <rect x="250" y="100" width="300" height="300" rx="10" fill="var(--surface-high)" stroke="var(--border-strong)" strokeWidth="2"/>
    
    {/* ESP-WROOM-32 Module */}
    <rect x="280" y="130" width="240" height="180" rx="5" fill="#222" stroke="#555" strokeWidth="2"/>
    <text x="400" y="210" fill="#fff" fontSize="24" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ESP-WROOM-32</text>
    <text x="400" y="240" fill="var(--secondary)" fontSize="14" fontFamily="monospace" textAnchor="middle">Wi-Fi & Bluetooth MCU</text>
    <path d="M 360 140 Q 400 170 440 140" fill="none" stroke="#666" strokeWidth="3"/> {/* Antenna squiggle */}
    
    {/* USB Port */}
    <rect x="360" y="380" width="80" height="40" rx="2" fill="#333" stroke="#888" strokeWidth="2"/>
    <text x="400" y="405" fill="#aaa" fontSize="12" fontFamily="sans-serif" textAnchor="middle">Micro USB</text>

    {/* Left Pins (Power/ADC) */}
    {[
      { y: 120, label: "3V3", desc: "3.3V Power Out", color: "#FF5555" },
      { y: 150, label: "EN", desc: "Enable / Reset", color: "#AAAAAA" },
      { y: 180, label: "VP", desc: "ADC1_0 / GPIO36", color: "#55FF55" },
      { y: 210, label: "VN", desc: "ADC1_3 / GPIO39", color: "#55FF55" },
      { y: 240, label: "D34", desc: "ADC1_6 / GPIO34", color: "#55FF55" },
      { y: 270, label: "D35", desc: "ADC1_7 / GPIO35", color: "#55FF55" },
      { y: 300, label: "D32", desc: "ADC1_4 / GPIO32", color: "#55FF55" },
      { y: 330, label: "D33", desc: "ADC1_5 / GPIO33", color: "#55FF55" },
      { y: 360, label: "GND", desc: "Ground", color: "#5555FF" }
    ].map((pin, i) => (
      <g key={`l${i}`}>
        <circle cx="260" cy={pin.y} r="5" fill="#gold"/>
        <line x1="260" x2="200" y1={pin.y} y2={pin.y} stroke={pin.color} strokeWidth="1.5"/>
        <text x="190" y={pin.y + 4} fill={pin.color} fontSize="14" fontFamily="monospace" textAnchor="end">{pin.label}</text>
        <text x="140" y={pin.y + 4} fill="#888" fontSize="10" fontFamily="sans-serif" textAnchor="end">{pin.desc}</text>
      </g>
    ))}

    {/* Right Pins (Digital/SPI/I2C) */}
    {[
      { y: 120, label: "D23", desc: "VSPI MOSI", color: "#FFaa00" },
      { y: 150, label: "D22", desc: "I2C SCL", color: "#FFaa00" },
      { y: 180, label: "TX0", desc: "UART TX", color: "#FF00FF" },
      { y: 210, label: "RX0", desc: "UART RX", color: "#FF00FF" },
      { y: 240, label: "D21", desc: "I2C SDA", color: "#FFaa00" },
      { y: 270, label: "D19", desc: "VSPI MISO", color: "#FFaa00" },
      { y: 300, label: "D18", desc: "VSPI CLK", color: "#FFaa00" },
      { y: 330, label: "D5", desc: "VSPI CS0", color: "#FFaa00" },
      { y: 360, label: "GND", desc: "Ground", color: "#5555FF" }
    ].map((pin, i) => (
      <g key={`r${i}`}>
        <circle cx="540" cy={pin.y} r="5" fill="#gold"/>
        <line x1="540" x2="600" y1={pin.y} y2={pin.y} stroke={pin.color} strokeWidth="1.5"/>
        <text x="610" y={pin.y + 4} fill={pin.color} fontSize="14" fontFamily="monospace" textAnchor="start">{pin.label}</text>
        <text x="660" y={pin.y + 4} fill="#888" fontSize="10" fontFamily="sans-serif" textAnchor="start">{pin.desc}</text>
      </g>
    ))}
  </SchematicWrapper>
);

// Module 02: LED & Resistor Fundamentals
export const Mod02Schematic = () => (
  <SchematicWrapper title="VOLTAGE DIVIDER & LED CIRCUIT">
    {/* Battery/Power Source */}
    <rect x="100" y="150" width="80" height="200" rx="10" fill="#222" stroke="#555" strokeWidth="2"/>
    <text x="140" y="255" fill="#fff" fontSize="24" fontFamily="sans-serif" textAnchor="middle">3.3V</text>
    <circle cx="140" cy="180" r="4" fill="#FF5555"/>
    <text x="140" y="170" fill="#FF5555" fontSize="16" fontFamily="sans-serif" textAnchor="middle">+</text>
    <circle cx="140" cy="320" r="4" fill="#5555FF"/>
    <text x="140" y="340" fill="#5555FF" fontSize="16" fontFamily="sans-serif" textAnchor="middle">-</text>

    {/* Wires */}
    <path d="M 140 180 V 100 H 400 V 180" fill="none" stroke="#FF5555" strokeWidth="4"/>
    <path d="M 140 320 V 400 H 400 V 320" fill="none" stroke="#5555FF" strokeWidth="4"/>

    {/* Resistor */}
    <g transform="translate(390, 180)">
      <path d="M 10 0 V 20 L 0 30 L 20 50 L 0 70 L 20 90 L 0 110 L 10 120 V 140" fill="none" stroke="#FFaa00" strokeWidth="4"/>
      <text x="40" y="80" fill="#fff" fontSize="18" fontFamily="monospace">220Ω</text>
      <text x="40" y="100" fill="#888" fontSize="12" fontFamily="sans-serif">Current Limiting</text>
    </g>

    {/* LED */}
    <g transform="translate(400, 320)">
      <polygon points="-20,-40 20,-40 0,0" fill="#FF5555"/>
      <line x1="-20" x2="20" y1="0" y2="0" stroke="#FF5555" strokeWidth="4"/>
      <line x1="0" x2="0" y1="0" y2="40" stroke="#5555FF" strokeWidth="4"/>
      <path d="M 25 -30 L 40 -45" fill="none" stroke="#FFaa00" strokeWidth="2" markerEnd="url(#arrow)"/>
      <path d="M 15 -15 L 30 -30" fill="none" stroke="#FFaa00" strokeWidth="2" markerEnd="url(#arrow)"/>
      <text x="45" y="-10" fill="#fff" fontSize="18" fontFamily="monospace">Red LED</text>
      <text x="45" y="10" fill="#888" fontSize="12" fontFamily="sans-serif">2.0V Forward Drop</text>
    </g>
    
    {/* Ohm's Law Equation */}
    <g transform="translate(500, 200)">
      <rect x="0" y="0" width="200" height="100" rx="8" fill="rgba(255,255,255,0.05)" stroke="var(--border)"/>
      <text x="100" y="30" fill="var(--primary)" fontSize="16" fontFamily="monospace" textAnchor="middle">Ohm's Law</text>
      <text x="100" y="60" fill="#fff" fontSize="20" fontFamily="sans-serif" textAnchor="middle" fontStyle="italic">V = I × R</text>
      <text x="100" y="85" fill="#888" fontSize="12" fontFamily="sans-serif" textAnchor="middle">R = (3.3V - 2V) / 0.02A ≈ 65Ω+</text>
    </g>
  </SchematicWrapper>
);

// Module 03: Digital I/O (Button)
export const Mod03Schematic = () => (
  <SchematicWrapper title="DIGITAL STATE & HARDWARE DEBOUNCING">
    {/* Microcontroller representation */}
    <rect x="550" y="100" width="200" height="300" rx="5" fill="#222" stroke="#555" strokeWidth="2"/>
    <text x="650" y="250" fill="#fff" fontSize="24" fontFamily="monospace" textAnchor="middle">ESP32</text>

    {/* Pull-down circuit */}
    <text x="250" y="80" fill="var(--primary)" fontSize="18" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">Pull-Down Button Circuit</text>
    
    {/* VCC */}
    <circle cx="250" cy="120" r="4" fill="#FF5555"/>
    <text x="250" y="110" fill="#FF5555" fontSize="14" fontFamily="monospace" textAnchor="middle">3.3V</text>
    
    {/* Button */}
    <path d="M 250 120 V 160" fill="none" stroke="#FF5555" strokeWidth="3"/>
    <circle cx="250" cy="160" r="3" fill="#fff"/>
    <circle cx="250" cy="220" r="3" fill="#fff"/>
    <path d="M 230 165 L 265 205" fill="none" stroke="#fff" strokeWidth="4"/> {/* Open switch */}
    <text x="180" y="195" fill="#fff" fontSize="16" fontFamily="sans-serif">SW1</text>
    <path d="M 180 170 Q 210 185 240 185" fill="none" stroke="#888" strokeWidth="2" markerEnd="url(#arrow)"/>
    <text x="120" y="165" fill="#888" fontSize="12">Push to close</text>

    {/* Junction & GPIO Wire */}
    <circle cx="250" cy="250" r="5" fill="#fff"/> {/* Node */}
    <path d="M 250 220 V 250 H 550" fill="none" stroke="#55FF55" strokeWidth="3"/>
    <text x="400" y="240" fill="#55FF55" fontSize="14" fontFamily="monospace">Digital Input (GPIO 4)</text>

    {/* Resistor (Pull-down) */}
    <path d="M 250 250 V 280 M 240 280 H 260 M 245 285 H 255 M 240 295 H 260 M 245 300 H 255 M 240 310 H 260 M 245 315 H 255 M 240 325 H 260 M 250 325 V 360" fill="none" stroke="#FFaa00" strokeWidth="3"/>
    <text x="280" y="300" fill="#fff" fontSize="16" fontFamily="monospace">10kΩ</text>
    
    {/* Capacitor for Debounce (Low pass filter) */}
    <circle cx="350" cy="250" r="5" fill="#fff"/> {/* Node */}
    <path d="M 350 250 V 290" fill="none" stroke="#fff" strokeWidth="2"/>
    <line x1="330" x2="370" y1="290" y2="290" stroke="#fff" strokeWidth="3"/>
    <line x1="330" x2="370" y1="298" y2="298" stroke="#fff" strokeWidth="3"/>
    <path d="M 350 298 V 360" fill="none" stroke="#fff" strokeWidth="2"/>
    <text x="380" y="300" fill="#fff" fontSize="16" fontFamily="monospace">100nF</text>
    <text x="380" y="320" fill="#888" fontSize="12" fontFamily="sans-serif">Hardware Debounce</text>

    {/* Ground */}
    <path d="M 250 360 H 350" fill="none" stroke="#5555FF" strokeWidth="3"/>
    <path d="M 300 360 V 390 M 280 390 H 320 M 290 396 H 310 M 295 402 H 305" fill="none" stroke="#5555FF" strokeWidth="3"/>
    <text x="340" y="380" fill="#5555FF" fontSize="14" fontFamily="monospace">GND</text>
  </SchematicWrapper>
);

// Module 04: Analog & PWM (Potentiometer)
export const Mod04Schematic = () => (
  <SchematicWrapper title="ANALOG / DIGITAL TRANSITIONS">
    {/* Microcontroller representation */}
    <rect x="50" y="100" width="150" height="300" rx="5" fill="#222" stroke="#555" strokeWidth="2"/>
    <text x="125" y="250" fill="#fff" fontSize="24" fontFamily="monospace" textAnchor="middle">ESP32</text>
    <text x="205" y="255" fill="#FFaa00" fontSize="14" fontFamily="monospace">ADC (GPIO 34)</text>
    <text x="205" y="155" fill="#FF5555" fontSize="14" fontFamily="monospace">3.3V</text>
    <text x="205" y="355" fill="#5555FF" fontSize="14" fontFamily="monospace">GND</text>
    
    {/* Potentiometer */}
    <g transform="translate(450, 150)">
      <rect x="0" y="0" width="80" height="200" rx="10" fill="#333" stroke="#888" strokeWidth="3"/>
      <circle cx="40" cy="100" r="25" fill="#111" stroke="#555" strokeWidth="4"/>
      <line x1="40" x2="55" y1="100" y2="85" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
      <path d="M 15 100 A 25 25 0 0 1 65 100" fill="none" stroke="#FFaa00" strokeWidth="3" strokeDasharray="4 4"/>
      
      {/* Internal resistance diagram */}
      <path d="M 0 50 H -30 V 150 H 0" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2"/>
      <path d="M -30 65 L -45 75 L -15 90 L -45 105 L -15 120 L -45 135 L -30 145" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/>
      <path d="M -32 100 L -10 100 L -18 92 M -10 100 L -18 108" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2"/> {/* Wiper arrow */}
      
      <text x="110" y="105" fill="#fff" fontSize="18" fontFamily="monospace">R1 = 10kΩ</text>
      <text x="110" y="125" fill="#888" fontSize="12" fontFamily="sans-serif">Linear Potentiometer</text>
      
      {/* Pins */}
      <circle cx="40" cy="0" r="5" fill="#FF5555"/>
      <circle cx="-10" cy="100" r="5" fill="#FFaa00"/> {/* Wiper pin representation connected to ADC */}
      <circle cx="40" cy="200" r="5" fill="#5555FF"/>
    </g>

    {/* Wiring */}
    <path d="M 200 150 H 490" fill="none" stroke="#FF5555" strokeWidth="3"/>
    <path d="M 200 250 H 440" fill="none" stroke="#FFaa00" strokeWidth="3"/>
    <path d="M 200 350 H 490" fill="none" stroke="#5555FF" strokeWidth="3"/>

    {/* Signal overlay */}
    <g transform="translate(250, 180)">
      <rect x="0" y="0" width="150" height="60" rx="4" fill="rgba(0,0,0,0.5)" stroke="#444"/>
      <text x="75" y="20" fill="var(--secondary)" fontSize="12" fontFamily="sans-serif" textAnchor="middle">Voltage Level</text>
      <path d="M 10 40 L 70 30 L 140 20" fill="none" stroke="#FFaa00" strokeWidth="2"/>
      <circle cx="70" cy="30" r="3" fill="#fff"/>
      <text x="70" y="55" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">~1.65V (2048)</text>
    </g>
  </SchematicWrapper>
);

// Module 05: Sensors (DHT22)
export const Mod05Schematic = () => (
  <SchematicWrapper title="DIGITAL SENSOR PROTOCOL">
    {/* Microcontroller representation */}
    <rect x="50" y="100" width="150" height="300" rx="5" fill="#222" stroke="#555" strokeWidth="2"/>
    <text x="125" y="250" fill="#fff" fontSize="24" fontFamily="monospace" textAnchor="middle">ESP32</text>
    <text x="205" y="255" fill="#55FF55" fontSize="14" fontFamily="monospace">GPIO 5</text>
    <text x="205" y="155" fill="#FF5555" fontSize="14" fontFamily="monospace">3.3V</text>
    <text x="205" y="355" fill="#5555FF" fontSize="14" fontFamily="monospace">GND</text>
    
    {/* DHT22 Sensor */}
    <g transform="translate(450, 150)">
      <rect x="0" y="0" width="120" height="150" rx="4" fill="#eee" stroke="#ccc" strokeWidth="2"/>
      {/* Vents */}
      <path d="M 20 20 H 100 M 20 40 H 100 M 20 60 H 100 M 20 80 H 100 M 20 100 H 100" fill="none" stroke="#ccc" strokeWidth="4"/>
      
      <text x="60" y="180" fill="#fff" fontSize="18" fontFamily="monospace" textAnchor="middle">DHT22</text>
      <text x="60" y="200" fill="#888" fontSize="12" fontFamily="sans-serif" textAnchor="middle">Temp & Humidity</text>
      
      {/* Pins */}
      <rect x="15" y="150" width="10" height="30" fill="silver"/>
      <rect x="45" y="150" width="10" height="30" fill="silver"/>
      <rect x="75" y="150" width="10" height="30" fill="silver"/>
      <rect x="105" y="150" width="10" height="30" fill="silver"/>
      
      <circle cx="20" cy="175" r="4" fill="#FF5555"/>
      <circle cx="50" cy="175" r="4" fill="#55FF55"/>
      <circle cx="80" cy="175" r="4" fill="#111"/> {/* NC */}
      <circle cx="110" cy="175" r="4" fill="#5555FF"/>
    </g>

    {/* Wiring */}
    <path d="M 200 150 H 470 V 325" fill="none" stroke="#FF5555" strokeWidth="3"/>
    <path d="M 200 250 H 500 V 325" fill="none" stroke="#55FF55" strokeWidth="3"/>
    <path d="M 200 350 H 560 V 325" fill="none" stroke="#5555FF" strokeWidth="3"/>
    
    {/* Pull-up Resistor for One-Wire */}
    <path d="M 350 150 V 170 M 340 170 H 360 M 345 175 H 355 M 340 185 H 360 M 345 190 H 355 M 340 200 H 360 M 345 205 H 355 M 340 215 H 360 M 350 215 V 250" fill="none" stroke="#FFaa00" strokeWidth="3"/>
    <text x="370" y="195" fill="#fff" fontSize="14" fontFamily="monospace">10kΩ</text>
    <text x="370" y="210" fill="#888" fontSize="10" fontFamily="sans-serif">Data Pull-up</text>

    {/* Data Signal Graphic */}
    <g transform="translate(260, 270)">
      <path d="M 0 30 H 20 V 10 H 40 V 30 H 60 V 10 H 120 V 30 H 140" fill="none" stroke="var(--primary)" strokeWidth="2"/>
      <text x="70" y="50" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">01100010 (One-Wire Payload)</text>
    </g>
  </SchematicWrapper>
);

// Module 06: Actuators (Relay)
export const Mod06Schematic = () => (
  <SchematicWrapper title="ISOLATED HIGH-POWER SWITCHING">
    {/* Microcontroller representation */}
    <rect x="50" y="200" width="100" height="200" rx="5" fill="#222" stroke="#555" strokeWidth="2"/>
    <text x="100" y="300" fill="#fff" fontSize="20" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 100,300)">ESP32</text>
    
    {/* Output Pin */}
    <circle cx="150" cy="300" r="4" fill="#55FF55"/>
    <text x="160" y="295" fill="#55FF55" fontSize="12" fontFamily="monospace">GPIO 12 Out</text>
    
    {/* Relay Module */}
    <g transform="translate(300, 150)">
      <rect x="0" y="0" width="200" height="250" rx="5" fill="#152b3c" stroke="#254b6c" strokeWidth="3"/> {/* PCB */}
      
      {/* Header Pins */}
      <rect x="-10" y="60" width="20" height="15" fill="#aaa"/>
      <rect x="-10" y="120" width="20" height="15" fill="#aaa"/>
      <rect x="-10" y="180" width="20" height="15" fill="#aaa"/>
      <text x="20" y="70" fill="#FF5555" fontSize="12" fontFamily="monospace">VCC (+5V)</text>
      <text x="20" y="130" fill="#55FF55" fontSize="12" fontFamily="monospace">IN</text>
      <text x="20" y="190" fill="#5555FF" fontSize="12" fontFamily="monospace">GND</text>
      
      {/* Optoisolator */}
      <rect x="50" y="100" width="40" height="40" fill="#111" stroke="#444"/>
      <text x="70" y="125" fill="#fff" fontSize="10" fontFamily="sans-serif" textAnchor="middle">OPTO</text>
      
      {/* Actual Relay Component */}
      <rect x="110" y="60" width="70" height="130" fill="#4ea" stroke="#2b8" strokeWidth="2"/>
      <text x="145" y="130" fill="#111" fontSize="16" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">SRD-5V</text>
      
      {/* Output Screws */}
      <rect x="180" y="80" width="30" height="20" fill="silver" stroke="#555"/>
      <rect x="180" y="120" width="30" height="20" fill="silver" stroke="#555"/>
      <rect x="180" y="160" width="30" height="20" fill="silver" stroke="#555"/>
      <circle cx="195" cy="90" r="5" fill="#333"/>
      <circle cx="195" cy="130" r="5" fill="#333"/>
      <circle cx="195" cy="170" r="5" fill="#333"/>
      
      <text x="130" y="50" fill="#fff" fontSize="14" fontFamily="monospace">NC</text>
      <text x="130" y="210" fill="#fff" fontSize="14" fontFamily="monospace">NO</text>
      <text x="220" y="130" fill="#fff" fontSize="14" fontFamily="monospace">COM</text>
    </g>

    {/* Wiring to Relay */}
    <path d="M 150 300 L 290 270" fill="none" stroke="#55FF55" strokeWidth="2"/>
    <path d="M 150 250 L 200 250 L 290 210" fill="none" stroke="#FF5555" strokeWidth="2"/> {/* 5V representing external power */}
    <path d="M 150 350 L 200 350 L 290 330" fill="none" stroke="#5555FF" strokeWidth="2"/>

    {/* AC Load Side (Danger) */}
    <g transform="translate(600, 200)">
      {/* Lightbulb */}
      <circle cx="50" cy="50" r="30" fill="#FFaa00" fillOpacity="0.8" stroke="#fff" strokeWidth="2"/>
      <path d="M 35 40 Q 50 20 65 40" fill="none" stroke="#fff" strokeWidth="2"/> {/* Filament */}
      <path d="M 40 78 V 90 H 60 V 78 Z" fill="#888"/> {/* Base */}
      
      {/* AC Power Source */}
      <circle cx="120" cy="150" r="25" fill="#111" stroke="#ff0000" strokeWidth="3"/>
      <path d="M 105 150 Q 115 130 120 150 T 135 150" fill="none" stroke="#ff0000" strokeWidth="3"/>
      <text x="120" y="195" fill="#ff0000" fontSize="16" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">120/240V AC</text>
      
      {/* AC Wiring */}
      <path d="M 120 125 V 80 H 60" fill="none" stroke="#fff" strokeWidth="4"/> {/* Neutral to bulb */}
      <path d="M 50 90 V 150 H -105" fill="none" stroke="#ff5555" strokeWidth="4" strokeDasharray="8 4"/> {/* Hot from bulb to NO */}
      <path d="M -105 110 H -30 V 150 H 95" fill="none" stroke="#ff5555" strokeWidth="4"/> {/* Hot from COM to AC source */}
    </g>

    {/* Separation barrier line */}
    <line x1="530" x2="530" y1="50" y2="450" stroke="#FF0000" strokeWidth="2" strokeDasharray="10 10"/>
    <text x="530" y="40" fill="#FF0000" fontSize="14" fontFamily="monospace" textAnchor="middle">GALVANIC ISOLATION BARRIER</text>
  </SchematicWrapper>
);

// Module 07: Wi-Fi & Web Server
export const Mod07Schematic = () => (
  <SchematicWrapper title="EMBEDDED WEB SERVER ARCHITECTURE">
    {/* Microcontroller */}
    <rect x="50" y="150" width="180" height="200" rx="8" fill="#222" stroke="var(--primary)" strokeWidth="3"/>
    <text x="140" y="200" fill="#fff" fontSize="22" fontFamily="monospace" textAnchor="middle">ESP32</text>
    
    <rect x="70" y="220" width="140" height="110" rx="4" fill="#333"/>
    <text x="140" y="245" fill="var(--secondary)" fontSize="14" fontFamily="sans-serif" textAnchor="middle">FreeRTOS</text>
    <rect x="80" y="260" width="120" height="30" fill="#152b3c"/>
    <text x="140" y="280" fill="#4ea" fontSize="12" fontFamily="monospace" textAnchor="middle">TCP/IP Stack (LwIP)</text>
    <rect x="80" y="295" width="120" height="30" fill="#2c153c"/>
    <text x="140" y="315" fill="#e4a" fontSize="12" fontFamily="monospace" textAnchor="middle">AsyncWebServer</text>
    
    {/* Wi-Fi Waves */}
    <path d="M 250 250 A 50 50 0 0 1 250 150" fill="none" stroke="var(--primary)" strokeWidth="3"/>
    <path d="M 270 270 A 80 80 0 0 1 270 130" fill="none" stroke="var(--primary)" strokeWidth="3"/>
    <path d="M 290 290 A 110 110 0 0 1 290 110" fill="none" stroke="var(--primary)" strokeWidth="3"/>

    {/* Router */}
    <rect x="360" y="160" width="80" height="140" rx="5" fill="#444" stroke="#888" strokeWidth="2"/>
    <rect x="380" y="140" width="5" height="40" fill="#888"/>
    <rect x="415" y="140" width="5" height="40" fill="#888"/>
    <circle cx="400" cy="200" r="15" fill="#222"/>
    <circle cx="400" cy="200" r="5" fill="#55FF55"/>
    <text x="400" y="290" fill="#fff" fontSize="12" fontFamily="sans-serif" textAnchor="middle">Local WLAN</text>

    {/* Client Devices */}
    <g transform="translate(600, 100)">
      {/* Laptop */}
      <rect x="0" y="0" width="120" height="80" rx="4" fill="#222" stroke="#ccc" strokeWidth="2"/>
      <rect x="-10" y="80" width="140" height="10" rx="2" fill="#ccc"/>
      <rect x="10" y="10" width="100" height="60" fill="#111"/>
      <text x="60" y="45" fill="var(--primary)" fontSize="14" fontFamily="monospace" textAnchor="middle">Dashboard UI</text>
      
      {/* Phone */}
      <rect x="30" y="140" width="60" height="120" rx="8" fill="#222" stroke="#ccc" strokeWidth="2"/>
      <rect x="35" y="150" width="50" height="100" fill="#111"/>
      <text x="60" y="200" fill="var(--primary)" fontSize="10" fontFamily="monospace" textAnchor="middle">Dashboard UI</text>
      <circle cx="60" cy="255" r="3" fill="#ccc"/>
    </g>

    {/* Network Flow Lines */}
    <path d="M 460 180 L 580 140" fill="none" stroke="#FFaa00" strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#arrow)"/>
    <path d="M 460 220 L 580 200" fill="none" stroke="#FFaa00" strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#arrow)"/>
    
    <text x="520" y="155" fill="#FFaa00" fontSize="12" fontFamily="monospace" textAnchor="middle">HTTP GET/POST</text>
    <text x="520" y="235" fill="#FFaa00" fontSize="12" fontFamily="monospace" textAnchor="middle">WebSocket Data</text>
  </SchematicWrapper>
);

// Module 08: MQTT
export const Mod08Schematic = () => (
  <SchematicWrapper title="MQTT PUB/SUB TOPOLOGY">
    {/* MQTT Broker */}
    <rect x="320" y="100" width="160" height="280" rx="10" fill="#1a1a2e" stroke="#16213e" strokeWidth="4"/>
    <circle cx="400" cy="180" r="40" fill="#0f3460"/>
    <path d="M 370 180 L 400 150 L 430 180 L 400 210 Z" fill="#e94560"/>
    <text x="400" y="250" fill="#fff" fontSize="20" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">MQTT BROKER</text>
    <text x="400" y="280" fill="var(--secondary)" fontSize="14" fontFamily="monospace" textAnchor="middle">(e.g. Mosquitto)</text>
    <rect x="340" y="320" width="120" height="30" rx="15" fill="#0f3460"/>
    <text x="400" y="340" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">Port: 1883/8883</text>

    {/* Publishers (Sensors) */}
    <g transform="translate(50, 150)">
      <rect x="0" y="0" width="100" height="60" rx="5" fill="#222" stroke="#55FF55" strokeWidth="2"/>
      <text x="50" y="25" fill="#fff" fontSize="14" fontFamily="sans-serif" textAnchor="middle">ESP32 Temp</text>
      <text x="50" y="45" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">PUBLISHER</text>
      
      <rect x="0" y="120" width="100" height="60" rx="5" fill="#222" stroke="#55FF55" strokeWidth="2"/>
      <text x="50" y="145" fill="#fff" fontSize="14" fontFamily="sans-serif" textAnchor="middle">ESP32 Motion</text>
      <text x="50" y="165" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">PUBLISHER</text>
    </g>

    {/* Publisher Lines */}
    <path d="M 160 180 L 300 200" fill="none" stroke="#55FF55" strokeWidth="2" markerEnd="url(#arrow)"/>
    <text x="240" y="180" fill="#55FF55" fontSize="12" fontFamily="monospace">home/temp/living</text>
    
    <path d="M 160 300 L 300 240" fill="none" stroke="#55FF55" strokeWidth="2" markerEnd="url(#arrow)"/>
    <text x="240" y="285" fill="#55FF55" fontSize="12" fontFamily="monospace">home/motion/hall</text>

    {/* Subscribers (Clients) */}
    <g transform="translate(650, 100)">
      <rect x="0" y="0" width="100" height="60" rx="5" fill="#222" stroke="#FF5555" strokeWidth="2"/>
      <text x="50" y="25" fill="#fff" fontSize="14" fontFamily="sans-serif" textAnchor="middle">Python Script</text>
      <text x="50" y="45" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">SUBSCRIBER</text>
      
      <rect x="0" y="100" width="100" height="60" rx="5" fill="#222" stroke="#FF5555" strokeWidth="2"/>
      <text x="50" y="125" fill="#fff" fontSize="14" fontFamily="sans-serif" textAnchor="middle">Node-RED</text>
      <text x="50" y="145" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">SUBSCRIBER</text>
      
      <rect x="0" y="200" width="100" height="60" rx="5" fill="#222" stroke="#FF5555" strokeWidth="2"/>
      <text x="50" y="225" fill="#fff" fontSize="14" fontFamily="sans-serif" textAnchor="middle">Mobile App</text>
      <text x="50" y="245" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">SUBSCRIBER</text>
    </g>

    {/* Subscriber Lines */}
    <path d="M 490 150 L 630 130" fill="none" stroke="#FF5555" strokeWidth="2" markerEnd="url(#arrow)"/>
    <text x="560" y="130" fill="#FF5555" fontSize="12" fontFamily="monospace">home/temp/#</text>
    
    <path d="M 490 200 L 630 200" fill="none" stroke="#FF5555" strokeWidth="2" markerEnd="url(#arrow)"/>
    <text x="560" y="190" fill="#FF5555" fontSize="12" fontFamily="monospace">home/+/hall</text>
    
    <path d="M 490 280 L 630 250" fill="none" stroke="#FF5555" strokeWidth="2" markerEnd="url(#arrow)"/>
    <text x="560" y="280" fill="#FF5555" fontSize="12" fontFamily="monospace">home/#</text>
  </SchematicWrapper>
);

// Module 09: Cloud
export const Mod09Schematic = () => (
  <SchematicWrapper title="CLOUD TELEMETRY INGESTION">
    <g transform="translate(100, 200)">
      <rect x="0" y="0" width="80" height="120" rx="5" fill="#222" stroke="var(--primary)" strokeWidth="2"/>
      <circle cx="40" cy="30" r="15" fill="#152b3c"/>
      <text x="40" y="80" fill="#fff" fontSize="16" fontFamily="sans-serif" textAnchor="middle">IoT Node</text>
      <text x="40" y="100" fill="#888" fontSize="10" fontFamily="monospace" textAnchor="middle">ESP32</text>
    </g>

    <path d="M 200 240 Q 250 180 320 220 T 450 240" fill="none" stroke="#55FF55" strokeWidth="3" strokeDasharray="10 5" markerEnd="url(#arrow)"/>
    <text x="320" y="195" fill="#55FF55" fontSize="14" fontFamily="monospace" textAnchor="middle">JSON Payload (POST / MQTT)</text>

    <g transform="translate(480, 120)">
      {/* Cloud Shape */}
      <path d="M 60 120 A 40 40 0 0 1 60 40 A 60 60 0 0 1 180 40 A 40 40 0 0 1 180 120 Z" fill="#111827" stroke="#374151" strokeWidth="4"/>
      <text x="120" y="70" fill="#fff" fontSize="24" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">AWS IoT Core</text>
      
      {/* Internal Cloud Services */}
      <rect x="40" y="150" width="160" height="100" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2"/>
      
      <rect x="60" y="170" width="120" height="25" rx="4" fill="#0f172a"/>
      <text x="120" y="187" fill="#38bdf8" fontSize="12" fontFamily="monospace" textAnchor="middle">Rules Engine</text>
      
      <rect x="60" y="210" width="50" height="25" rx="4" fill="#0f172a"/>
      <text x="85" y="227" fill="#a78bfa" fontSize="12" fontFamily="monospace" textAnchor="middle">Lambda</text>
      
      <rect x="130" y="210" width="50" height="25" rx="4" fill="#0f172a"/>
      <text x="155" y="227" fill="#fb923c" fontSize="12" fontFamily="monospace" textAnchor="middle">DynamoDB</text>
      
      <path d="M 120 195 V 210" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)"/>
    </g>
  </SchematicWrapper>
);

// Module 10: Capstone
export const Mod10Schematic = () => (
  <SchematicWrapper title="CAPSTONE: SMART ENVIRONMENT MONITOR">
    {/* Central Core */}
    <rect x="300" y="150" width="200" height="200" rx="15" fill="#222" stroke="var(--primary)" strokeWidth="3"/>
    <text x="400" y="250" fill="#fff" fontSize="28" fontFamily="monospace" textAnchor="middle">ESP32 Core</text>
    <text x="400" y="280" fill="#888" fontSize="12" fontFamily="sans-serif" textAnchor="middle">Master Controller</text>

    {/* Sensor Inputs (Left) */}
    <g transform="translate(50, 100)">
      <rect x="0" y="0" width="120" height="80" rx="8" fill="#152b3c" stroke="#254b6c" strokeWidth="2"/>
      <text x="60" y="30" fill="#4ea" fontSize="16" fontFamily="sans-serif" textAnchor="middle">DHT22</text>
      <text x="60" y="55" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">Temp/Humid</text>
    </g>
    <path d="M 170 140 L 300 200" fill="none" stroke="#4ea" strokeWidth="2" markerEnd="url(#arrow)"/>

    <g transform="translate(50, 220)">
      <rect x="0" y="0" width="120" height="80" rx="8" fill="#2c153c" stroke="#4b256c" strokeWidth="2"/>
      <text x="60" y="30" fill="#e4a" fontSize="16" fontFamily="sans-serif" textAnchor="middle">BH1750</text>
      <text x="60" y="55" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">Light Level</text>
    </g>
    <path d="M 170 260 L 300 250" fill="none" stroke="#e4a" strokeWidth="2" markerEnd="url(#arrow)"/>

    <g transform="translate(50, 340)">
      <rect x="0" y="0" width="120" height="80" rx="8" fill="#3c2b15" stroke="#6c4b25" strokeWidth="2"/>
      <text x="60" y="30" fill="#ea4" fontSize="16" fontFamily="sans-serif" textAnchor="middle">PIR</text>
      <text x="60" y="55" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">Motion</text>
    </g>
    <path d="M 170 380 L 300 300" fill="none" stroke="#ea4" strokeWidth="2" markerEnd="url(#arrow)"/>

    {/* Actuator Outputs (Bottom/Right) */}
    <g transform="translate(600, 340)">
      <rect x="0" y="0" width="120" height="80" rx="8" fill="#222" stroke="#FF5555" strokeWidth="2"/>
      <text x="60" y="30" fill="#FF5555" fontSize="16" fontFamily="sans-serif" textAnchor="middle">Relay</text>
      <text x="60" y="55" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">HVAC Control</text>
    </g>
    <path d="M 500 300 L 600 380" fill="none" stroke="#FF5555" strokeWidth="2" markerEnd="url(#arrow)"/>

    <g transform="translate(600, 220)">
      <rect x="0" y="0" width="120" height="80" rx="8" fill="#222" stroke="#FFaa00" strokeWidth="2"/>
      <text x="60" y="30" fill="#FFaa00" fontSize="16" fontFamily="sans-serif" textAnchor="middle">OLED</text>
      <text x="60" y="55" fill="#fff" fontSize="12" fontFamily="monospace" textAnchor="middle">Local Display</text>
    </g>
    <path d="M 500 250 L 600 260" fill="none" stroke="#FFaa00" strokeWidth="2" markerEnd="url(#arrow)"/>

    {/* Cloud Uplink (Top) */}
    <path d="M 400 150 V 60" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#arrow)"/>
    <g transform="translate(300, 10)">
      <rect x="0" y="0" width="200" height="50" rx="25" fill="#111827" stroke="#374151" strokeWidth="2"/>
      <text x="100" y="30" fill="#38bdf8" fontSize="16" fontFamily="sans-serif" textAnchor="middle" fontWeight="bold">AWS IoT Core</text>
    </g>
  </SchematicWrapper>
);
