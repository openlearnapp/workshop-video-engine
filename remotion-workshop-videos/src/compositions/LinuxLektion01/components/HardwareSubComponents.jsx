// High-quality SVG representations of real hardware sub-components
// Each component looks like the actual physical part

// ─── CPU SUB-COMPONENTS ───────────────────────────────────────────────────────

export function CPUDieCore({ w = 220, h = 160 }) {
  const cores = [[8,8],[58,8],[108,8],[158,8],[8,50],[58,50],[108,50],[158,50]];
  return (
    <svg viewBox="0 0 220 160" width={w} height={h}>
      <defs>
        <linearGradient id="cpuDieBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b0f1a" /><stop offset="100%" stopColor="#14202e" />
        </linearGradient>
        <linearGradient id="cpuCoreFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1d5fa8" /><stop offset="100%" stopColor="#0a3d70" />
        </linearGradient>
        <linearGradient id="cpuCacheBar" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0d3a6b" /><stop offset="50%" stopColor="#1a5fa8" /><stop offset="100%" stopColor="#0d3a6b" />
        </linearGradient>
      </defs>
      <rect width="220" height="160" fill="url(#cpuDieBg)" rx="4" />
      {/* Die edge highlight */}
      <rect x="1" y="1" width="218" height="158" fill="none" stroke="#58a6ff" strokeWidth="0.8" rx="3.5" opacity="0.35" />
      {/* 8 Core blocks */}
      {cores.map(([x,y],i) => (
        <g key={i}>
          <rect x={x} y={y} width="42" height="37" rx="2.5" fill="url(#cpuCoreFill)" />
          <rect x={x+1} y={y+1} width="40" height="35" rx="2" fill="none" stroke="#58a6ff" strokeWidth="0.5" opacity="0.5" />
          {/* Core internal grid */}
          <line x1={x+14} y1={y+3} x2={x+14} y2={y+34} stroke="#1a7ad4" strokeWidth="0.4" opacity="0.7" />
          <line x1={x+28} y1={y+3} x2={x+28} y2={y+34} stroke="#1a7ad4" strokeWidth="0.4" opacity="0.7" />
          <line x1={x+3} y1={y+18} x2={x+39} y2={y+18} stroke="#1a7ad4" strokeWidth="0.4" opacity="0.7" />
          <text x={x+21} y={y+13} textAnchor="middle" fontSize="5" fill="#93c5fd" fontFamily="monospace" fontWeight="bold">CORE</text>
          <text x={x+21} y={y+22} textAnchor="middle" fontSize="8" fill="#3b82f6" fontFamily="monospace" fontWeight="900">{i}</text>
          {/* L2 cache per core */}
          <rect x={x+2} y={y+29} width="38" height="6" rx="1" fill="#0a2d55" />
          <text x={x+21} y={y+34} textAnchor="middle" fontSize="4" fill="#60a5fa" fontFamily="monospace">L2</text>
        </g>
      ))}
      {/* L3 Cache band */}
      <rect x="4" y="94" width="212" height="20" rx="3" fill="url(#cpuCacheBar)" />
      <text x="110" y="107" textAnchor="middle" fontSize="7.5" fill="#93c5fd" fontFamily="monospace" fontWeight="bold" letterSpacing="1">L3 CACHE — 32 MB</text>
      {/* Metal interconnect lines */}
      {[29,79,129,179].map(x => (
        <line key={x} x1={x} y1="91" x2={x} y2="94" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5" />
      ))}
      {/* IO + Memory controller */}
      <rect x="4" y="118" width="100" height="18" rx="2" fill="#0d1f38" stroke="#1e40af" strokeWidth="0.8" />
      <text x="54" y="130" textAnchor="middle" fontSize="6.5" fill="#7dd3fc" fontFamily="monospace">I/O DIE</text>
      <rect x="116" y="118" width="100" height="18" rx="2" fill="#0d1f38" stroke="#1e40af" strokeWidth="0.8" />
      <text x="166" y="130" textAnchor="middle" fontSize="6.5" fill="#7dd3fc" fontFamily="monospace">MEM CTRL</text>
      {/* Bottom trace bus */}
      <rect x="4" y="140" width="212" height="16" rx="2" fill="#060c18" />
      {Array.from({length:26},(_,i) => (
        <rect key={i} x={6+i*8} y="142" width="5" height="12" rx="1" fill="#1e3a5f" opacity="0.9" />
      ))}
      <text x="200" y="152" textAnchor="end" fontSize="5" fill="#1e40af" fontFamily="Arial" fontWeight="bold">Intel® Core™</text>
    </svg>
  );
}

export function CPUPinGrid({ w = 200, h = 200 }) {
  return (
    <svg viewBox="0 0 200 200" width={w} height={h}>
      <defs>
        <linearGradient id="cpuPcbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d3a1a" /><stop offset="100%" stopColor="#0a2d14" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#cpuPcbGrad)" rx="4" />
      <rect x="1" y="1" width="198" height="198" fill="none" stroke="#22c55e" strokeWidth="0.8" rx="3.5" opacity="0.3" />
      {/* LGA pin grid — 23×23 = 529 pins */}
      {Array.from({length:23},(_,row) => Array.from({length:23},(_,col) => {
        const x = 12 + col * 7.8, y = 12 + row * 7.8;
        // CPU socket has some missing pins in pattern
        const skip = (col === 11 && row === 11) || (col === 0 && row === 0) || (col === 22 && row === 0) || (col === 0 && row === 22) || (col === 22 && row === 22);
        if (skip) return null;
        return <circle key={`${row}-${col}`} cx={x} cy={y} r="2.4" fill="#d4a017" opacity="0.88" />;
      }))}
      {/* Orientation triangle */}
      <path d="M5 5 L18 5 L5 18 Z" fill="#d4a017" opacity="0.6" />
      {/* Center marking */}
      <circle cx="100" cy="100" r="6" fill="none" stroke="#22c55e" strokeWidth="1" opacity="0.4" />
      {/* LGA label */}
      <text x="100" y="193" textAnchor="middle" fontSize="6" fill="#16a34a" fontFamily="monospace">LGA 1700 — 1700 CONTACTS</text>
    </svg>
  );
}

export function CPUHeatSpreader({ w = 200, h = 200 }) {
  return (
    <svg viewBox="0 0 200 200" width={w} height={h}>
      <defs>
        <linearGradient id="cpuIhsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9ca3af" /><stop offset="25%" stopColor="#e5e7eb" />
          <stop offset="50%" stopColor="#f9fafb" /><stop offset="75%" stopColor="#d1d5db" /><stop offset="100%" stopColor="#6b7280" />
        </linearGradient>
        <linearGradient id="cpuIhsCenter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#374151" /><stop offset="100%" stopColor="#1f2937" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#cpuIhsGrad)" rx="6" />
      {/* Surface brushing lines */}
      {Array.from({length:30},(_,i) => (
        <line key={i} x1="0" y1={i*7} x2="200" y2={i*7} stroke="white" strokeWidth="0.3" opacity="0.15" />
      ))}
      {/* Center thermal compound area */}
      <rect x="50" y="50" width="100" height="100" rx="4" fill="url(#cpuIhsCenter)" opacity="0.85" />
      {/* Engravings */}
      <rect x="58" y="80" width="84" height="20" rx="3" fill="none" stroke="#9ca3af" strokeWidth="0.8" opacity="0.5" />
      <text x="100" y="93" textAnchor="middle" fontSize="9" fill="#6b7280" fontFamily="Arial" fontWeight="bold" letterSpacing="2">INTEL</text>
      <text x="100" y="118" textAnchor="middle" fontSize="5.5" fill="#4b5563" fontFamily="monospace">i9-13900K</text>
      <text x="100" y="128" textAnchor="middle" fontSize="4.5" fill="#374151" fontFamily="monospace">SN: K12345678</text>
      {/* Corner screws */}
      {[[16,16],[184,16],[16,184],[184,184]].map(([cx,cy],i) => (
        <g key={i}><circle cx={cx} cy={cy} r="7" fill="#6b7280" /><circle cx={cx} cy={cy} r="4" fill="#374151" /><line x1={cx-3} y1={cy} x2={cx+3} y2={cy} stroke="#9ca3af" strokeWidth="1.2" /><line x1={cx} y1={cy-3} x2={cx} y2={cy+3} stroke="#9ca3af" strokeWidth="1.2" /></g>
      ))}
      <text x="100" y="197" textAnchor="middle" fontSize="4.5" fill="#9ca3af" fontFamily="monospace">INTEGRATED HEAT SPREADER</text>
    </svg>
  );
}

export function CPUSubstrate({ w = 200, h = 180 }) {
  return (
    <svg viewBox="0 0 200 180" width={w} height={h}>
      <defs>
        <linearGradient id="cpuSubBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1c2a0e" /><stop offset="100%" stopColor="#152008" />
        </linearGradient>
      </defs>
      <rect width="200" height="180" fill="url(#cpuSubBg)" rx="4" />
      {/* Gold trace network */}
      {[[10,40,180,40],[10,70,180,70],[10,100,180,100],[10,130,180,130]].map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4a017" strokeWidth="0.6" opacity="0.3" />
      ))}
      {[[30,20,30,160],[70,20,70,160],[110,20,110,160],[150,20,150,160]].map(([x1,y1,x2,y2],i) => (
        <line key={`v${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d4a017" strokeWidth="0.6" opacity="0.3" />
      ))}
      {/* Capacitor array */}
      {Array.from({length:16},(_,i) => (
        <g key={i}>
          <rect x={8+i*12} y="15" width="8" height="12" rx="2" fill="#1a1a1a" />
          <rect x={10+i*12} y="17" width="4" height="8" rx="1" fill="#333" />
        </g>
      ))}
      {/* Center die cavity */}
      <rect x="50" y="35" width="100" height="100" rx="3" fill="#0d1a05" stroke="#4d7c0f" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="100" y="87" textAnchor="middle" fontSize="8" fill="#65a30d" fontFamily="monospace">DIE SITE</text>
      <text x="100" y="100" textAnchor="middle" fontSize="6" fill="#4d7c0f" fontFamily="monospace">BGA PAD ARRAY</text>
      {/* Bottom gold pads */}
      {Array.from({length:22},(_,i) => (
        <rect key={i} x={5+i*9} y="158" width="6" height="18" rx="1" fill="#d4a017" opacity="0.8" />
      ))}
      <text x="100" y="175" textAnchor="middle" fontSize="5" fill="#a16207" fontFamily="monospace">CPU SUBSTRATE PCB</text>
    </svg>
  );
}

export function CPUL3Cache({ w = 240, h = 120 }) {
  return (
    <svg viewBox="0 0 240 120" width={w} height={h}>
      <defs>
        <linearGradient id="l3Bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f172a" /><stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill="url(#l3Bg)" rx="4" />
      {/* Cache slices */}
      {Array.from({length:8},(_,i) => (
        <g key={i}>
          <rect x={6+i*29} y="12" width="25" height="70" rx="2" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="0.8" />
          {/* Cache lines visualization */}
          {Array.from({length:12},(_,j) => (
            <rect key={j} x={8+i*29} y={15+j*5} width="21" height="3" rx="0.5" fill="#1d4ed8" opacity={0.3+j*0.05} />
          ))}
          <text x={18+i*29} y="93" textAnchor="middle" fontSize="5.5" fill="#93c5fd" fontFamily="monospace">S{i}</text>
        </g>
      ))}
      {/* Interconnect ring */}
      <rect x="4" y="96" width="232" height="14" rx="2" fill="#1e3a5f" />
      <text x="120" y="106" textAnchor="middle" fontSize="6.5" fill="#60a5fa" fontFamily="monospace" letterSpacing="1">MESH RING INTERCONNECT</text>
      {/* Size label */}
      <text x="120" y="116" textAnchor="middle" fontSize="5" fill="#2563eb" fontFamily="monospace">32MB SHARED L3 — 8 SLICES × 4MB</text>
      <rect x="1" y="1" width="238" height="118" fill="none" stroke="#3b82f6" strokeWidth="0.7" rx="3.5" opacity="0.3" />
    </svg>
  );
}

export function CPUIODie({ w = 220, h = 120 }) {
  const blocks = [
    {x:8,  label:'PCIe 5.0', sub:'x16 CTRL', c:'#3b82f6'},
    {x:58, label:'USB 4.0',  sub:'CTRL',     c:'#8b5cf6'},
    {x:108,label:'DDR5',     sub:'MEM BUS',  c:'#06b6d4'},
    {x:158,label:'Thund.5',  sub:'CTRL',     c:'#f59e0b'},
  ];
  return (
    <svg viewBox="0 0 220 120" width={w} height={h}>
      <defs>
        <linearGradient id="ioDieBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d1117" /><stop offset="100%" stopColor="#1c1f2e" />
        </linearGradient>
      </defs>
      <rect width="220" height="120" fill="url(#ioDieBg)" rx="4" />
      {blocks.map((b,i) => (
        <g key={i}>
          <rect x={b.x} y="10" width="46" height="60" rx="3" fill={b.c+'22'} stroke={b.c} strokeWidth="1" />
          <text x={b.x+23} y="35" textAnchor="middle" fontSize="5.5" fill={b.c} fontFamily="monospace" fontWeight="bold">{b.label}</text>
          <text x={b.x+23} y="48" textAnchor="middle" fontSize="5" fill={b.c+'99'} fontFamily="monospace">{b.sub}</text>
          {/* Block indicators */}
          {[0,1,2].map(j => <rect key={j} x={b.x+4+j*14} y="55" width="11" height="10" rx="1" fill={b.c+'33'} stroke={b.c+'66'} strokeWidth="0.5" />)}
        </g>
      ))}
      {/* Bottom bus */}
      <rect x="4" y="76" width="212" height="12" rx="2" fill="#0d1117" />
      {Array.from({length:28},(_,i) => <rect key={i} x={6+i*7.5} y="78" width="5" height="8" rx="0.5" fill="#1e3a5f" />)}
      <text x="110" y="100" textAnchor="middle" fontSize="6.5" fill="#4b5563" fontFamily="monospace">I/O DIE — 10nm ESF</text>
      <text x="110" y="112" textAnchor="middle" fontSize="5" fill="#374151" fontFamily="monospace">PCIe · USB · Thunderbolt · Memory</text>
      <rect x="1" y="1" width="218" height="118" fill="none" stroke="#58a6ff" strokeWidth="0.7" rx="3.5" opacity="0.25" />
    </svg>
  );
}

// ─── RAM SUB-COMPONENTS ───────────────────────────────────────────────────────

export function DDR5Chip({ w = 150, h = 200 }) {
  return (
    <svg viewBox="0 0 150 200" width={w} height={h}>
      <defs>
        <linearGradient id="ddr5ChipBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0a" /><stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id="ddr5Top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#111" /><stop offset="50%" stopColor="#222" /><stop offset="100%" stopColor="#0d0d0d" />
        </linearGradient>
      </defs>
      <rect width="150" height="200" fill="url(#ddr5ChipBg)" rx="4" />
      {/* Chip package body */}
      <rect x="8" y="15" width="134" height="170" rx="3" fill="url(#ddr5Top)" />
      {/* Samsung markings */}
      <rect x="20" y="50" width="110" height="28" rx="3" fill="#111111" />
      <text x="75" y="67" textAnchor="middle" fontSize="11" fill="#22c55e" fontFamily="Arial" fontWeight="bold" letterSpacing="1">SAMSUNG</text>
      <rect x="20" y="85" width="110" height="18" rx="2" fill="#0a0a0a" />
      <text x="75" y="97" textAnchor="middle" fontSize="8.5" fill="#86efac" fontFamily="monospace" fontWeight="bold">DDR5-6400</text>
      <text x="75" y="115" textAnchor="middle" fontSize="7.5" fill="#4ade80" fontFamily="monospace">16Gb × 8 BANK</text>
      <text x="75" y="130" textAnchor="middle" fontSize="6" fill="#16a34a" fontFamily="monospace">K4RAH165WA-BCWM</text>
      <text x="75" y="145" textAnchor="middle" fontSize="6" fill="#166534" fontFamily="monospace">KOREA 2024.08</text>
      {/* Ball grid array visualization */}
      <rect x="10" y="155" width="130" height="30" rx="2" fill="#050505" />
      {Array.from({length:9},(_,row) => Array.from({length:14},(_,col) => (
        <circle key={`${row}-${col}`} cx={16+col*9} cy={160+row*3.2} r="1.4" fill="#d4a017" opacity="0.7" />
      )))}
      {/* Edge highlights */}
      <rect x="8" y="15" width="134" height="170" rx="3" fill="none" stroke="#22c55e" strokeWidth="0.8" opacity="0.3" />
      {/* Pin 1 marker */}
      <circle cx="14" cy="21" r="3" fill="#22c55e" opacity="0.5" />
      <text x="75" y="193" textAnchor="middle" fontSize="5" fill="#15803d" fontFamily="monospace">DDR5 SDRAM CHIP</text>
    </svg>
  );
}

export function RAMStickFull({ w = 280, h = 90 }) {
  return (
    <svg viewBox="0 0 280 90" width={w} height={h}>
      <defs>
        <linearGradient id="ramPcbGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#14401a" /><stop offset="50%" stopColor="#0d2e10" /><stop offset="100%" stopColor="#14401a" />
        </linearGradient>
      </defs>
      <rect width="280" height="90" fill="url(#ramPcbGrad)" rx="3" />
      {/* DDR5 chips — 8 per side */}
      {Array.from({length:8},(_,i) => (
        <g key={i}>
          <rect x={8+i*33} y="8" width="28" height="38" rx="2" fill="#0a0a0a" />
          <rect x={10+i*33} y="10" width="24" height="34" rx="1.5" fill="#111" />
          <text x={22+i*33} y="22" textAnchor="middle" fontSize="4" fill="#1a803d" fontFamily="monospace">SK</text>
          <text x={22+i*33} y="30" textAnchor="middle" fontSize="3.5" fill="#166534" fontFamily="monospace">DDR5</text>
          <text x={22+i*33} y="38" textAnchor="middle" fontSize="3" fill="#14532d" fontFamily="monospace">8Gb</text>
        </g>
      ))}
      {/* PCB traces */}
      {[50,60].map(y => <line key={y} x1="5" y1={y} x2="275" y2={y} stroke="#22c55e" strokeWidth="0.4" opacity="0.25" />)}
      {/* Gold contacts */}
      <rect x="10" y="72" width="260" height="16" rx="1" fill="#78350f" />
      {Array.from({length:52},(_,i) => <rect key={i} x={12+i*5} y="73" width="3.5" height="14" rx="0.5" fill="#d4a017" opacity="0.92" />)}
      {/* Notch */}
      <rect x="115" y="72" width="12" height="18" rx="1" fill="#0d2e10" />
      <rect x="1" y="1" width="278" height="88" fill="none" stroke="#16a34a" strokeWidth="0.7" rx="2.5" opacity="0.3" />
      <text x="140" y="65" textAnchor="middle" fontSize="5.5" fill="#14532d" fontFamily="monospace">DDR5-6400 16GB — Samsung</text>
    </svg>
  );
}

export function RAMGoldContacts({ w = 280, h = 70 }) {
  return (
    <svg viewBox="0 0 280 70" width={w} height={h}>
      <defs>
        <linearGradient id="ramEdgeBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1a0a" /><stop offset="100%" stopColor="#111108" />
        </linearGradient>
        <linearGradient id="goldContact" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" /><stop offset="40%" stopColor="#d4a017" /><stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>
      <rect width="280" height="70" fill="url(#ramEdgeBg)" rx="3" />
      {/* Contact fingers */}
      {Array.from({length:52},(_,i) => (
        <g key={i}>
          <rect x={12+i*5} y="8" width="3.5" height="50" rx="1" fill="url(#goldContact)" opacity="0.95" />
          {/* Reflection highlight */}
          <rect x={12.5+i*5} y="10" width="1" height="30" rx="0.5" fill="white" opacity="0.15" />
        </g>
      ))}
      {/* Notch gap */}
      <rect x="112" y="0" width="16" height="70" fill="url(#ramEdgeBg)" />
      <rect x="113" y="8" width="14" height="50" fill="#0d0d06" rx="1" />
      {/* Top PCB edge */}
      <rect x="0" y="0" width="280" height="10" rx="3" fill="#1a3a0e" />
      <rect x="0" y="58" width="280" height="12" rx="3" fill="#0a0a0a" />
      {/* Edge markings */}
      <text x="58" y="66" textAnchor="middle" fontSize="4" fill="#78350f" fontFamily="monospace">A1</text>
      <text x="221" y="66" textAnchor="middle" fontSize="4" fill="#78350f" fontFamily="monospace">A104</text>
      <text x="140" y="6" textAnchor="middle" fontSize="4.5" fill="#16a34a" fontFamily="monospace">DDR5 EDGE CONNECTOR — GOLD PLATED</text>
    </svg>
  );
}

export function RAMSPDChip({ w = 130, h = 130 }) {
  return (
    <svg viewBox="0 0 130 130" width={w} height={h}>
      <defs>
        <linearGradient id="spdBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0a" /><stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>
      <rect width="130" height="130" fill="url(#spdBg)" rx="5" />
      {/* Chip body */}
      <rect x="20" y="20" width="90" height="90" rx="4" fill="#111" stroke="#22c55e" strokeWidth="1" opacity="0.5" />
      <text x="65" y="50" textAnchor="middle" fontSize="7.5" fill="#22c55e" fontFamily="monospace" fontWeight="bold">EEPROM</text>
      <text x="65" y="63" textAnchor="middle" fontSize="6" fill="#86efac" fontFamily="monospace">SPD HUB</text>
      <text x="65" y="75" textAnchor="middle" fontSize="5.5" fill="#4ade80" fontFamily="monospace">I²C 3.3V</text>
      <text x="65" y="87" textAnchor="middle" fontSize="5" fill="#16a34a" fontFamily="monospace">512 bytes</text>
      {/* Pins */}
      {[0,1,2,3].map(i => <rect key={i} x={14} y={28+i*20} width="6" height="8" rx="1" fill="#d4a017" />)}
      {[0,1,2,3].map(i => <rect key={i} x={110} y={28+i*20} width="6" height="8" rx="1" fill="#d4a017" />)}
      {/* Pin 1 dot */}
      <circle cx="26" cy="26" r="3" fill="#22c55e" opacity="0.7" />
      <text x="65" y="122" textAnchor="middle" fontSize="5" fill="#15803d" fontFamily="monospace">SPD5118 JEDEC EEPROM</text>
    </svg>
  );
}

export function RAMTimingController({ w = 160, h = 140 }) {
  return (
    <svg viewBox="0 0 160 140" width={w} height={h}>
      <defs>
        <linearGradient id="ramCtrlBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d0d0d" /><stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>
      <rect width="160" height="140" fill="url(#ramCtrlBg)" rx="4" />
      <rect x="15" y="12" width="130" height="100" rx="3" fill="#111" stroke="#22c55e" strokeWidth="1" opacity="0.4" />
      {/* Internal blocks */}
      {[{x:22,y:18,w:55,h:28,label:'TIMING\nREG',c:'#22c55e'},{x:83,y:18,w:55,h:28,label:'PHASE\nLOCK',c:'#86efac'},{x:22,y:52,w:55,h:28,label:'VOLT\nREG',c:'#4ade80'},{x:83,y:52,w:55,h:28,label:'TEMP\nSENS',c:'#16a34a'}].map((b,i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="2" fill={b.c+'15'} stroke={b.c} strokeWidth="0.8" />
          <text x={b.x+b.w/2} y={b.y+b.h/2+2} textAnchor="middle" fontSize="6" fill={b.c} fontFamily="monospace" fontWeight="bold">{b.label.split('\n')[0]}</text>
          <text x={b.x+b.w/2} y={b.y+b.h/2+10} textAnchor="middle" fontSize="5" fill={b.c+'99'} fontFamily="monospace">{b.label.split('\n')[1]}</text>
        </g>
      ))}
      {/* Pins all sides */}
      {[0,1,2,3,4].map(i => [<rect key={`t${i}`} x={25+i*23} y="4" width="8" height="8" rx="1" fill="#d4a017" />, <rect key={`b${i}`} x={25+i*23} y="120" width="8" height="12" rx="1" fill="#d4a017" />])}
      {[0,1,2,3].map(i => [<rect key={`l${i}`} x="4" y={22+i*24} width="11" height="8" rx="1" fill="#d4a017" />, <rect key={`r${i}`} x="145" y={22+i*24} width="11" height="8" rx="1" fill="#d4a017" />])}
      <text x="80" y="126" textAnchor="middle" fontSize="5.5" fill="#14532d" fontFamily="monospace">DDR5 PMIC / TIMING CTRL</text>
      <text x="80" y="136" textAnchor="middle" fontSize="4.5" fill="#166534" fontFamily="monospace">XMP 3.0 — EXPO</text>
    </svg>
  );
}

// ─── GPU SUB-COMPONENTS ───────────────────────────────────────────────────────

export function GPUDieChip({ w = 220, h = 180 }) {
  const sms = Array.from({length:12},(_,i) => ({x: 8+i%6*35, y: 10+Math.floor(i/6)*70}));
  return (
    <svg viewBox="0 0 220 180" width={w} height={h}>
      <defs>
        <linearGradient id="gpuDieBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d0a1a" /><stop offset="100%" stopColor="#1a142e" />
        </linearGradient>
        <linearGradient id="gpuSmFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4c1d95" /><stop offset="100%" stopColor="#2e1065" />
        </linearGradient>
      </defs>
      <rect width="220" height="180" fill="url(#gpuDieBg)" rx="4" />
      {/* Streaming Multiprocessors */}
      {sms.map((sm,i) => (
        <g key={i}>
          <rect x={sm.x} y={sm.y} width="30" height="62" rx="2" fill="url(#gpuSmFill)" />
          <rect x={sm.x+1} y={sm.y+1} width="28" height="60" rx="2" fill="none" stroke="#7c3aed" strokeWidth="0.6" opacity="0.7" />
          {/* CUDA cores grid */}
          {Array.from({length:16},(_,j) => <rect key={j} x={sm.x+3+(j%4)*6} y={sm.y+3+Math.floor(j/4)*8} width="5" height="6" rx="0.5" fill="#6d28d9" opacity="0.8" />)}
          <text x={sm.x+15} y={sm.y+55} textAnchor="middle" fontSize="4.5" fill="#a78bfa" fontFamily="monospace">SM{i}</text>
        </g>
      ))}
      {/* L2 Cache */}
      <rect x="4" y="148" width="212" height="16" rx="2" fill="#1e1b4b" stroke="#4f46e5" strokeWidth="0.8" />
      <text x="110" y="159" textAnchor="middle" fontSize="6.5" fill="#818cf8" fontFamily="monospace" fontWeight="bold">96MB L2 CACHE — ADA LOVELACE</text>
      {/* Raster + ROPs */}
      <rect x="4" y="166" width="100" height="12" rx="2" fill="#1a1a3a" />
      <text x="54" y="175" textAnchor="middle" fontSize="6" fill="#6366f1" fontFamily="monospace">176 ROPs</text>
      <rect x="116" y="166" width="100" height="12" rx="2" fill="#1a1a3a" />
      <text x="166" y="175" textAnchor="middle" fontSize="6" fill="#6366f1" fontFamily="monospace">4th Gen RT Cores</text>
      <text x="190" y="10" textAnchor="end" fontSize="5.5" fill="#3730a3" fontFamily="Arial" fontWeight="bold">NVIDIA®</text>
      <rect x="1" y="1" width="218" height="178" fill="none" stroke="#7c3aed" strokeWidth="0.7" rx="3.5" opacity="0.35" />
    </svg>
  );
}

export function GDDR6XChip({ w = 160, h = 160 }) {
  return (
    <svg viewBox="0 0 160 160" width={w} height={h}>
      <defs>
        <linearGradient id="gddrBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0a" /><stop offset="100%" stopColor="#141414" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" fill="url(#gddrBg)" rx="4" />
      <rect x="15" y="15" width="130" height="110" rx="3" fill="#111" />
      <rect x="17" y="17" width="126" height="106" rx="2.5" fill="#0a0a0a" stroke="#7c3aed" strokeWidth="0.7" opacity="0.5" />
      {/* GDDR6X die rings */}
      {[0,1,2,3].map(i => <rect key={i} x={22+i*15} y={22+i*7} width={116-i*30} height={96-i*14} rx="2" fill="none" stroke="#6d28d9" strokeWidth="0.5" opacity={0.6-i*0.1} />)}
      <text x="80" y="55" textAnchor="middle" fontSize="8.5" fill="#a78bfa" fontFamily="Arial" fontWeight="bold">Micron</text>
      <text x="80" y="70" textAnchor="middle" fontSize="7.5" fill="#7c3aed" fontFamily="monospace" fontWeight="bold">GDDR6X</text>
      <text x="80" y="84" textAnchor="middle" fontSize="6.5" fill="#6d28d9" fontFamily="monospace">2GB 24Gbps</text>
      <text x="80" y="97" textAnchor="middle" fontSize="5.5" fill="#4c1d95" fontFamily="monospace">MT61K256M32JE-21</text>
      {/* Ball array */}
      {Array.from({length:6},(_,row) => Array.from({length:8},(_,col) => (
        <circle key={`${row}-${col}`} cx={20+col*18} cy={132+row*4.5} r="2.2" fill="#d4a017" opacity="0.75" />
      )))}
      <text x="80" y="155" textAnchor="middle" fontSize="5" fill="#4c1d95" fontFamily="monospace">VRAM — HIGH BANDWIDTH</text>
    </svg>
  );
}

export function GPUVRMPhase({ w = 200, h = 130 }) {
  return (
    <svg viewBox="0 0 200 130" width={w} height={h}>
      <defs>
        <linearGradient id="vrmPcbBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a0d2e" /><stop offset="100%" stopColor="#120a20" />
        </linearGradient>
      </defs>
      <rect width="200" height="130" fill="url(#vrmPcbBg)" rx="4" />
      {/* Inductor coils */}
      {[0,1,2,3].map(i => (
        <g key={i}>
          <rect x={8+i*48} y="10" width="40" height="40" rx="4" fill="#78350f" stroke="#d97706" strokeWidth="1" />
          {/* Coil winding lines */}
          {Array.from({length:6},(_,j) => (
            <rect key={j} x={12+i*48} y={13+j*5} width="32" height="3.5" rx="1.5" fill="#92400e" stroke="#f59e0b" strokeWidth="0.4" />
          ))}
          <text x={28+i*48} y="60" textAnchor="middle" fontSize="5.5" fill="#f59e0b" fontFamily="monospace">L{i+1}</text>
          <text x={28+i*48} y="68" textAnchor="middle" fontSize="4.5" fill="#d97706" fontFamily="monospace">220nH</text>
        </g>
      ))}
      {/* MOSFETs */}
      {[0,1,2,3,4,5,6,7].map(i => (
        <g key={i}>
          <rect x={8+i*23} y="78" width="18" height="28" rx="2" fill="#1a1a1a" stroke="#7c3aed" strokeWidth="0.7" />
          <text x={17+i*23} y="92" textAnchor="middle" fontSize="4" fill="#7c3aed" fontFamily="monospace">N</text>
          <text x={17+i*23} y="100" textAnchor="middle" fontSize="3.5" fill="#6d28d9" fontFamily="monospace">FET</text>
        </g>
      ))}
      <text x="100" y="118" textAnchor="middle" fontSize="6" fill="#6d28d9" fontFamily="monospace">GPU VRM — 24 POWER PHASES</text>
      <rect x="1" y="1" width="198" height="128" fill="none" stroke="#7c3aed" strokeWidth="0.7" rx="3.5" opacity="0.25" />
    </svg>
  );
}

export function PCIeConnector({ w = 300, h = 65 }) {
  return (
    <svg viewBox="0 0 300 65" width={w} height={h}>
      <defs>
        <linearGradient id="pcieBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0d1a0d" /><stop offset="100%" stopColor="#0a1408" />
        </linearGradient>
      </defs>
      <rect width="300" height="65" fill="url(#pcieBg)" rx="3" />
      {/* PCIe x16 finger contacts */}
      {Array.from({length:82},(_,i) => (
        <g key={i}>
          <rect x={8+i*3.5} y="8" width="2.5" height="44" rx="0.5" fill="#d4a017" opacity={i < 11 ? 0.95 : 0.8} />
          {/* Reflection */}
          <rect x={8.4+i*3.5} y="10" width="0.7" height="28" rx="0.3" fill="white" opacity="0.12" />
        </g>
      ))}
      {/* Key slot */}
      <rect x="46" y="6" width="8" height="55" rx="2" fill="url(#pcieBg)" />
      <rect x="48" y="8" width="4" height="50" rx="1" fill="#0a0a0a" />
      {/* PCB edge */}
      <rect x="0" y="0" width="300" height="8" rx="3" fill="#1a3a0e" />
      <rect x="0" y="52" width="300" height="13" rx="3" fill="#0d2a0a" />
      <text x="170" y="61" textAnchor="middle" fontSize="5" fill="#16a34a" fontFamily="monospace">PCIe 4.0 × 4 — NVMe M.2 KEY-M</text>
    </svg>
  );
}

export function GPUDisplayPorts({ w = 220, h = 100 }) {
  const ports = [
    {x:10, w:38, h:28, label:'DP 2.1',  c:'#4f46e5'},
    {x:54, w:38, h:28, label:'DP 2.1',  c:'#4f46e5'},
    {x:98, w:38, h:28, label:'HDMI 2.1',c:'#7c3aed'},
    {x:142,w:38, h:28, label:'DP 2.1',  c:'#4f46e5'},
    {x:186,w:38, h:28, label:'USB-C',   c:'#0ea5e9'},
  ];
  return (
    <svg viewBox="0 0 230 100" width={w} height={h}>
      <rect width="230" height="100" fill="#0d0d0d" rx="4" />
      {ports.map((p,i) => (
        <g key={i}>
          {/* Port housing */}
          <rect x={p.x} y="20" width={p.w} height={p.h} rx="3" fill="#1a1a1a" stroke={p.c} strokeWidth="1.2" />
          {/* Port inner */}
          <rect x={p.x+4} y="24" width={p.w-8} height={p.h-8} rx="2" fill="#0a0a0a" />
          <text x={p.x+p.w/2} y="60" textAnchor="middle" fontSize="5.5" fill={p.c} fontFamily="monospace">{p.label}</text>
          {/* Port pins */}
          {Array.from({length:8},(_,j) => <rect key={j} x={p.x+5+j*3.8} y="28" width="2.5" height={p.h-14} rx="0.5" fill={p.c+'66'} />)}
        </g>
      ))}
      <text x="115" y="78" textAnchor="middle" fontSize="6.5" fill="#6d28d9" fontFamily="monospace">DISPLAY OUTPUT CLUSTER</text>
      <text x="115" y="90" textAnchor="middle" fontSize="5.5" fill="#4c1d95" fontFamily="monospace">4× DP 2.1 · 1× HDMI 2.1 · USB-C</text>
      <rect x="1" y="1" width="228" height="98" fill="none" stroke="#7c3aed" strokeWidth="0.6" rx="3.5" opacity="0.25" />
    </svg>
  );
}

// ─── SSD SUB-COMPONENTS ───────────────────────────────────────────────────────

export function NANDFlash3D({ w = 180, h = 160 }) {
  return (
    <svg viewBox="0 0 180 160" width={w} height={h}>
      <defs>
        <linearGradient id="nandBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0a" /><stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>
      <rect width="180" height="160" fill="url(#nandBg)" rx="4" />
      <rect x="20" y="15" width="140" height="110" rx="3" fill="#111" />
      {/* V-NAND stack visualization — side view */}
      {Array.from({length:16},(_,i) => (
        <g key={i}>
          <rect x="30" y={20+i*6} width="120" height="4.5" rx="0.5" fill={`hsl(${200+i*3}, 50%, ${12+i*1.5}%)`} />
          <rect x="30" y={20+i*6} width="1" height="4.5" fill="#f59e0b" opacity="0.7" />
          <rect x="149" y={20+i*6} width="1" height="4.5" fill="#f59e0b" opacity="0.7" />
          {i % 4 === 0 && <text x="155" y={24+i*6} fontSize="4" fill="#78350f" fontFamily="monospace">{i===0?'WL0':i===4?'WL64':i===8?'WL128':'WL192'}</text>}
        </g>
      ))}
      {/* Top label */}
      <text x="90" y="12" textAnchor="middle" fontSize="5.5" fill="#d97706" fontFamily="monospace">V-NAND 3D — 236 LAYERS</text>
      {/* Chip markings */}
      <text x="90" y="140" textAnchor="middle" fontSize="7.5" fill="#f59e0b" fontFamily="Arial" fontWeight="bold">Samsung</text>
      <text x="90" y="150" textAnchor="middle" fontSize="6" fill="#d97706" fontFamily="monospace">V-NAND TLC 256Gb</text>
      <text x="90" y="158" textAnchor="middle" fontSize="5" fill="#92400e" fontFamily="monospace">K9DUGY8J5A</text>
      <rect x="1" y="1" width="178" height="158" fill="none" stroke="#f59e0b" strokeWidth="0.7" rx="3.5" opacity="0.3" />
    </svg>
  );
}

export function NVMeController({ w = 160, h = 150 }) {
  return (
    <svg viewBox="0 0 160 150" width={w} height={h}>
      <defs>
        <linearGradient id="nvmeBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d0d0d" /><stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id="nvmeCoreFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c2d12" /><stop offset="100%" stopColor="#431407" />
        </linearGradient>
      </defs>
      <rect width="160" height="150" fill="url(#nvmeBg)" rx="4" />
      <rect x="12" y="12" width="136" height="110" rx="3" fill="#111" />
      {/* Core blocks */}
      {[{x:18,y:18,label:'FTL\nENG',c:'#ea580c'},{x:72,y:18,label:'ECC\nENG',c:'#dc2626'},{x:18,y:65,label:'PCIe\n4.0',c:'#f59e0b'},{x:72,y:65,label:'DRAM\nIF',c:'#f97316'}].map((b,i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width="48" height="42" rx="2.5" fill="url(#nvmeCoreFill)" stroke={b.c} strokeWidth="0.8" />
          <text x={b.x+24} y={b.y+20} textAnchor="middle" fontSize="6.5" fill={b.c} fontFamily="monospace" fontWeight="bold">{b.label.split('\n')[0]}</text>
          <text x={b.x+24} y={b.y+31} textAnchor="middle" fontSize="6" fill={b.c+'aa'} fontFamily="monospace">{b.label.split('\n')[1]}</text>
        </g>
      ))}
      {/* NAND Interface block */}
      <rect x="126" y="18" width="18" height="89" rx="2" fill="#7c2d12" stroke="#ea580c" strokeWidth="0.8" />
      <text x="135" y="65" textAnchor="middle" fontSize="5.5" fill="#fb923c" fontFamily="monospace" style={{writingMode:'tb'}}>NAND IF</text>
      {/* Pins */}
      {[0,1,2,3,4,5].map(i => [<rect key={`t${i}`} x={15+i*22} y="4" width="14" height="8" rx="1" fill="#d4a017" />, <rect key={`b${i}`} x={15+i*22} y="126" width="14" height="12" rx="1" fill="#d4a017" />])}
      <text x="80" y="143" textAnchor="middle" fontSize="5.5" fill="#92400e" fontFamily="monospace">Phison E26 — NVMe 2.0</text>
      <text x="80" y="149" textAnchor="middle" fontSize="4.5" fill="#78350f" fontFamily="monospace">14000/12000 MB/s</text>
      <rect x="1" y="1" width="158" height="148" fill="none" stroke="#f59e0b" strokeWidth="0.7" rx="3.5" opacity="0.3" />
    </svg>
  );
}

export function M2FormFactor({ w = 300, h = 45 }) {
  return (
    <svg viewBox="0 0 300 45" width={w} height={h}>
      <defs>
        <linearGradient id="m2Bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1a2e" /><stop offset="100%" stopColor="#0d0d1f" />
        </linearGradient>
      </defs>
      {/* M.2 2280 PCB form factor */}
      <rect width="300" height="45" fill="url(#m2Bg)" rx="3" />
      {/* Component area markings */}
      {[{x:10,w:35,label:'CTRL'},{x:55,w:55,label:'NAND A'},{x:120,w:55,label:'NAND B'},{x:185,w:55,label:'NAND C'},{x:250,w:30,label:'DRAM'}].map((c,i) => (
        <g key={i}>
          <rect x={c.x} y="5" width={c.w} height="25" rx="2" fill="#1a1a3a" stroke="#f59e0b" strokeWidth="0.6" opacity="0.7" />
          <text x={c.x+c.w/2} y="20" textAnchor="middle" fontSize="5.5" fill="#f59e0b" fontFamily="monospace">{c.label}</text>
        </g>
      ))}
      {/* Gold traces */}
      {[32,36,40].map(y => <line key={y} x1="5" y1={y} x2="285" y2={y} stroke="#d4a017" strokeWidth="0.4" opacity="0.25" />)}
      {/* M-key notch + contacts */}
      <rect x="0" y="32" width="300" height="13" rx="2" fill="#0d0d0d" />
      {Array.from({length:60},(_,i) => <rect key={i} x={2+i*5} y="33" width="3.5" height="11" rx="0.5" fill="#d4a017" opacity={i===14||i===15?0.1:0.8} />)}
      {/* M-key notch */}
      <rect x="73" y="31" width="11" height="15" rx="1" fill="url(#m2Bg)" />
      <text x="150" y="44" textAnchor="middle" fontSize="4" fill="#f59e0b" fontFamily="monospace" opacity="0.7">M.2 2280 — PCIe 4.0 × 4</text>
    </svg>
  );
}

export function DRAMCacheChip({ w = 140, h = 130 }) {
  return (
    <svg viewBox="0 0 140 130" width={w} height={h}>
      <defs>
        <linearGradient id="dramBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0a0a" /><stop offset="100%" stopColor="#1a1410" />
        </linearGradient>
      </defs>
      <rect width="140" height="130" fill="url(#dramBg)" rx="4" />
      <rect x="15" y="10" width="110" height="90" rx="3" fill="#111" stroke="#f59e0b" strokeWidth="0.8" opacity="0.45" />
      {/* Die rings */}
      {[0,1,2].map(i => <rect key={i} x={22+i*14} y={17+i*10} width={96-i*28} height={76-i*20} rx="2" fill="none" stroke="#d97706" strokeWidth="0.5" opacity={0.5-i*0.1} />)}
      <text x="70" y="42" textAnchor="middle" fontSize="8" fill="#f59e0b" fontFamily="Arial" fontWeight="bold">SK</text>
      <text x="70" y="55" textAnchor="middle" fontSize="8" fill="#ea580c" fontFamily="Arial" fontWeight="bold">Hynix</text>
      <text x="70" y="70" textAnchor="middle" fontSize="6.5" fill="#d97706" fontFamily="monospace">LPDDR4X</text>
      <text x="70" y="82" textAnchor="middle" fontSize="5.5" fill="#92400e" fontFamily="monospace">2GB Cache</text>
      {/* Balls */}
      {Array.from({length:4},(_,row) => Array.from({length:7},(_,col) => (
        <circle key={`${row}-${col}`} cx={18+col*16} cy={108+row*5} r="2.2" fill="#d4a017" opacity="0.75" />
      )))}
      <text x="70" y="125" textAnchor="middle" fontSize="5" fill="#78350f" fontFamily="monospace">SSD DRAM CACHE</text>
    </svg>
  );
}
