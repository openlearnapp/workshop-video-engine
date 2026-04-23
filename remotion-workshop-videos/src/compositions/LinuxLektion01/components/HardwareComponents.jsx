// Photorealistic hardware component SVGs
import { useCurrentFrame } from 'remotion';

export function CPUChip({ size = 240, glowing = false, frame = 0 }) {
  const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;
  const glow = glowing ? `drop-shadow(0 0 ${20 * pulse}px #58a6ff) drop-shadow(0 0 ${40 * pulse}px #1f6feb88)` : 'none';

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={{ filter: glow }}>
      {/* Base chip body */}
      <defs>
        <linearGradient id="cpuMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a8a8a" />
          <stop offset="30%" stopColor="#c8c8c8" />
          <stop offset="50%" stopColor="#e8e8e8" />
          <stop offset="70%" stopColor="#b0b0b0" />
          <stop offset="100%" stopColor="#686868" />
        </linearGradient>
        <linearGradient id="cpuTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2a2a2a" />
          <stop offset="40%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id="cpuBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0066cc" />
          <stop offset="100%" stopColor="#0044aa" />
        </linearGradient>
      </defs>

      {/* PCB substrate */}
      <rect x="20" y="20" width="160" height="160" rx="4" fill="#1a6b1a" />

      {/* Chip package (IHS - Integrated Heat Spreader) */}
      <rect x="35" y="35" width="130" height="130" rx="3" fill="url(#cpuMetal)" />
      <rect x="38" y="38" width="124" height="124" rx="2" fill="url(#cpuTop)" />

      {/* Intel/AMD logo area */}
      <rect x="60" y="75" width="80" height="30" rx="4" fill="#0055bb" opacity="0.8" />
      <text x="100" y="94" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold" fontFamily="Arial">INTEL</text>
      <text x="100" y="107" textAnchor="middle" fontSize="7" fill="#88aaff" fontFamily="Arial">Core i9</text>

      {/* Circuit traces on top */}
      <line x1="45" y1="60" x2="75" y2="60" stroke="#58a6ff" strokeWidth="0.5" opacity="0.4" />
      <line x1="125" y1="60" x2="155" y2="60" stroke="#58a6ff" strokeWidth="0.5" opacity="0.4" />
      <line x1="45" y1="140" x2="75" y2="140" stroke="#58a6ff" strokeWidth="0.5" opacity="0.4" />
      <line x1="125" y1="140" x2="155" y2="140" stroke="#58a6ff" strokeWidth="0.5" opacity="0.4" />

      {/* Pins grid at bottom */}
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={23 + col * 20} y={163 + row * 2}
            width="3" height="5" rx="0.5"
            fill="#d4a017" opacity="0.8"
          />
        ))
      )}

      {/* Side pins left */}
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={`l${i}`} x="14" y={42 + i * 12} width="6" height="3" rx="0.5" fill="#d4a017" opacity="0.8" />
      ))}
      {/* Side pins right */}
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={`r${i}`} x="180" y={42 + i * 12} width="6" height="3" rx="0.5" fill="#d4a017" opacity="0.8" />
      ))}
      {/* Side pins top */}
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={`t${i}`} x={42 + i * 12} y="14" width="3" height="6" rx="0.5" fill="#d4a017" opacity="0.8" />
      ))}

      {glowing && (
        <rect x="35" y="35" width="130" height="130" rx="3" fill="none"
          stroke="#58a6ff" strokeWidth="1.5" opacity={pulse * 0.6} />
      )}
    </svg>
  );
}

export function RAMStick({ size = 220, glowing = false, frame = 0 }) {
  const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;
  const glow = glowing ? `drop-shadow(0 0 ${16 * pulse}px #3fb950)` : 'none';

  return (
    <svg viewBox="0 0 240 80" width={size} height={size * 80 / 240} style={{ filter: glow }}>
      <defs>
        <linearGradient id="pcbGreen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a5c1a" />
          <stop offset="50%" stopColor="#0f3d0f" />
          <stop offset="100%" stopColor="#1a5c1a" />
        </linearGradient>
      </defs>

      {/* PCB base */}
      <rect x="0" y="10" width="240" height="60" rx="2" fill="url(#pcbGreen)" />

      {/* Gold connector at bottom */}
      <rect x="20" y="55" width="200" height="14" rx="1" fill="#8B7355" />
      {Array.from({ length: 40 }, (_, i) => (
        <rect key={i} x={22 + i * 5} y="56" width="3" height="12" fill="#d4a017" opacity="0.9" />
      ))}

      {/* RAM chips */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <g key={i}>
          <rect x={12 + i * 38} y="14" width="32" height="20" rx="2" fill="#1a1a1a" />
          <rect x={14 + i * 38} y="16" width="28" height="16" rx="1" fill="#0d0d0d" />
          {/* Chip markings */}
          <text x={28 + i * 38} y="26" textAnchor="middle" fontSize="4" fill="#333" fontFamily="monospace">SK</text>
          <text x={28 + i * 38} y="30" textAnchor="middle" fontSize="3.5" fill="#333" fontFamily="monospace">8GB</text>
        </g>
      ))}

      {/* PCB traces */}
      {[22, 30, 38, 46].map(y => (
        <line key={y} x1="10" y1={y} x2="230" y2={y} stroke="#3fb950" strokeWidth="0.3" opacity="0.3" />
      ))}

      {/* Heat spreader top edge */}
      <rect x="0" y="10" width="240" height="4" rx="2" fill="#888" opacity="0.4" />

      {glowing && (
        <rect x="0" y="10" width="240" height="60" rx="2" fill="none"
          stroke="#3fb950" strokeWidth="1.5" opacity={pulse * 0.7} />
      )}
    </svg>
  );
}

export function GPUCard({ size = 280, glowing = false, frame = 0 }) {
  const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;
  const fanSpin = frame * 4;
  const glow = glowing ? `drop-shadow(0 0 ${20 * pulse}px #bc8cff)` : 'none';

  return (
    <svg viewBox="0 0 280 130" width={size} height={size * 130 / 280} style={{ filter: glow }}>
      <defs>
        <linearGradient id="gpuBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>

      {/* PCB */}
      <rect x="0" y="15" width="280" height="100" rx="4" fill="#1a2040" />

      {/* Fan shroud */}
      <rect x="5" y="20" width="160" height="90" rx="6" fill="url(#gpuBody)" />
      <rect x="8" y="23" width="154" height="84" rx="4" fill="#111" />

      {/* Two fans */}
      {[45, 115].map(cx => (
        <g key={cx} transform={`translate(${cx}, 65)`}>
          <circle r="30" fill="#0a0a0a" stroke="#333" strokeWidth="1" />
          <circle r="26" fill="#111" />
          {/* Fan blades */}
          {Array.from({ length: 7 }, (_, i) => {
            const angle = (i / 7) * 360 + fanSpin;
            const rad = angle * Math.PI / 180;
            return (
              <path
                key={i}
                d={`M0 0 Q${Math.cos(rad) * 20} ${Math.sin(rad) * 20} ${Math.cos(rad + 0.8) * 24} ${Math.sin(rad + 0.8) * 24} Z`}
                fill="#222" stroke="#444" strokeWidth="0.5"
              />
            );
          })}
          <circle r="5" fill="#333" />
          <circle r="2" fill="#555" />
        </g>
      ))}

      {/* GPU chip */}
      <rect x="175" y="40" width="55" height="55" rx="3" fill="#2a2a2a" stroke="#444" strokeWidth="1" />
      <rect x="178" y="43" width="49" height="49" rx="2" fill="#1a1a1a" />
      <text x="202" y="65" textAnchor="middle" fontSize="7" fill="#bc8cff" fontWeight="bold" fontFamily="Arial">NVIDIA</text>
      <text x="202" y="75" textAnchor="middle" fontSize="6" fill="#aaa" fontFamily="Arial">RTX 4070</text>

      {/* VRAM chips */}
      {[180, 200, 220, 240].map(x => (
        <rect key={x} x={x} y="100" width="16" height="10" rx="1" fill="#1a1a1a" stroke="#333" strokeWidth="0.5" />
      ))}

      {/* Power connectors */}
      <rect x="255" y="25" width="22" height="15" rx="2" fill="#333" />
      {[258, 264, 270].map(x => (
        <rect key={x} x={x} y="27" width="4" height="10" rx="1" fill="#111" />
      ))}

      {/* Display outputs */}
      {[5, 28, 48, 65].map(x => (
        <rect key={x} x={x} y="15" width="18" height="8" rx="1" fill="#222" />
      ))}

      {glowing && (
        <rect x="5" y="20" width="160" height="90" rx="6" fill="none"
          stroke="#bc8cff" strokeWidth="1.5" opacity={pulse * 0.7} />
      )}
    </svg>
  );
}

export function SSDChip({ size = 220, glowing = false, frame = 0 }) {
  const pulse = Math.sin(frame * 0.05) * 0.15 + 0.85;
  const glow = glowing ? `drop-shadow(0 0 ${16 * pulse}px #f0883e)` : 'none';

  return (
    <svg viewBox="0 0 220 40" width={size} height={size * 40 / 220} style={{ filter: glow }}>
      <defs>
        <linearGradient id="ssdPcb" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1a1a3a" />
          <stop offset="100%" stopColor="#0d0d2a" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="220" height="40" rx="3" fill="url(#ssdPcb)" stroke="#333" strokeWidth="0.5" />

      {/* Controller chip */}
      <rect x="8" y="6" width="34" height="28" rx="2" fill="#1a1a1a" />
      <rect x="10" y="8" width="30" height="24" rx="1" fill="#0d0d0d" />
      <text x="25" y="19" textAnchor="middle" fontSize="4.5" fill="#f0883e" fontFamily="monospace">SM2267</text>
      <text x="25" y="25" textAnchor="middle" fontSize="3.5" fill="#666" fontFamily="monospace">NVMe</text>

      {/* NAND Flash chips */}
      {[50, 90, 130, 170].map(x => (
        <g key={x}>
          <rect x={x} y="5" width="36" height="30" rx="2" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="0.5" />
          <rect x={x + 2} y="7" width="32" height="26" rx="1" fill="#0a0a0a" />
          <text x={x + 18} y="18" textAnchor="middle" fontSize="4" fill="#666" fontFamily="monospace">NAND</text>
          <text x={x + 18} y="25" textAnchor="middle" fontSize="3.5" fill="#444" fontFamily="monospace">256GB</text>
        </g>
      ))}

      {/* M.2 edge connector */}
      {Array.from({ length: 36 }, (_, i) => (
        <rect key={i} x={2 + i * 6} y="34" width="4" height="5" rx="0.5" fill="#d4a017" opacity="0.7" />
      ))}

      {glowing && (
        <rect x="0" y="0" width="220" height="40" rx="3" fill="none"
          stroke="#f0883e" strokeWidth="1.5" opacity={pulse * 0.7} />
      )}
    </svg>
  );
}

export function MotherboardFull({ size = 500, explodeProgress = 0, focusComponent = null, frame = 0 }) {
  const currentFrame = useCurrentFrame();
  const f = frame || currentFrame;

  const components = [
    { id: 'cpu', label: 'CPU', x: 180, y: 140, w: 90, h: 90, color: '#58a6ff', flyX: -220, flyY: -160 },
    { id: 'ram', label: 'RAM', x: 310, y: 100, w: 140, h: 32, color: '#3fb950', flyX: 100, flyY: -200 },
    { id: 'gpu', label: 'GPU', x: 100, y: 280, w: 220, h: 60, color: '#bc8cff', flyX: -230, flyY: 120 },
    { id: 'ssd', label: 'SSD', x: 340, y: 240, w: 100, h: 24, color: '#f0883e', flyX: 180, flyY: 100 },
    { id: 'power', label: 'Power', x: 60, y: 100, w: 70, h: 70, color: '#e3b341', flyX: -160, flyY: -180 },
  ];

  return (
    <div style={{
      perspective: '800px',
      perspectiveOrigin: '50% 40%',
    }}>
      <div style={{
        transform: `rotateX(${15 - explodeProgress * 5}deg) rotateY(${Math.sin(f * 0.015) * 8}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s linear',
      }}>
    <svg viewBox="0 0 500 420" width={size} height={size * 420 / 500}>
      <defs>
        <linearGradient id="pcbBoard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d2a0d" />
          <stop offset="100%" stopColor="#0a1f0a" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* PCB base */}
      <rect x="40" y="30" width="420" height="360" rx="8"
        fill="url(#pcbBoard)"
        stroke="#1a5c1a" strokeWidth="1.5"
        opacity={1 - explodeProgress * 0.7}
      />

      {/* Mounting holes */}
      {[[55, 45], [445, 45], [55, 375], [445, 375]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#0a0a0a" stroke="#555" strokeWidth="1"
          opacity={1 - explodeProgress * 0.7} />
      ))}

      {/* PCB traces */}
      {explodeProgress < 0.3 && (
        <g opacity={1 - explodeProgress * 3} stroke="#1a8c1a" strokeWidth="0.8" fill="none">
          <path d="M225 185 L310 132" />
          <path d="M225 185 L200 280" />
          <path d="M225 185 L390 252" />
          <path d="M225 185 L95 135" />
          <path d="M310 132 L310 100" strokeDasharray="3 2" />
          <path d="M95 135 L95 100" strokeDasharray="3 2" />
        </g>
      )}

      {/* CPU socket outline */}
      {explodeProgress < 0.5 && (
        <rect x="172" y="132" width="106" height="106" rx="4"
          fill="none" stroke="#58a6ff" strokeWidth="1" strokeDasharray="4 3"
          opacity={0.4 * (1 - explodeProgress * 2)}
        />
      )}

      {/* RAM slots */}
      {explodeProgress < 0.5 && [0, 1].map(i => (
        <rect key={i} x="308" y={98 + i * 38} width="144" height="36" rx="2"
          fill="none" stroke="#3fb950" strokeWidth="0.8"
          opacity={0.3 * (1 - explodeProgress * 2)}
        />
      ))}

      {/* PCB capacitors and small components */}
      {explodeProgress < 0.4 && Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={80 + (i % 4) * 40} cy={350 + Math.floor(i / 4) * 15}
          r="4" fill="#1a1a1a" stroke="#333" strokeWidth="0.5"
          opacity={0.6 * (1 - explodeProgress * 2.5)}
        />
      ))}

      {/* The actual components */}
      {components.map((comp) => {
        const isFocused = focusComponent === comp.id;
        const isUnfocused = focusComponent && !isFocused;

        const tx = comp.x + comp.flyX * explodeProgress;
        const ty = comp.y + comp.flyY * explodeProgress;
        const scale = isFocused ? 1.4 : (isUnfocused ? 0.6 : 1);
        const opacity = isUnfocused ? 0.25 : 1;

        return (
          <g key={comp.id} opacity={opacity}>
            <g transform={`translate(${tx + comp.w / 2}, ${ty + comp.h / 2}) scale(${scale})`}>
              <rect
                x={-comp.w / 2} y={-comp.h / 2}
                width={comp.w} height={comp.h}
                rx="4"
                fill={comp.color + '20'}
                stroke={comp.color}
                strokeWidth={isFocused ? 2.5 : 1.5}
              />
              {isFocused && (
                <>
                  <rect
                    x={-comp.w / 2 - 6} y={-comp.h / 2 - 6}
                    width={comp.w + 12} height={comp.h + 12}
                    rx="8" fill="none"
                    stroke={comp.color} strokeWidth="1"
                    opacity="0.4"
                  />
                  <rect
                    x={-comp.w / 2 - 12} y={-comp.h / 2 - 12}
                    width={comp.w + 24} height={comp.h + 24}
                    rx="12" fill="none"
                    stroke={comp.color} strokeWidth="0.5"
                    opacity="0.2"
                  />
                </>
              )}
              {/* Component icon grid pattern */}
              {Array.from({ length: 3 }, (_, row) =>
                Array.from({ length: 4 }, (_, col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={-comp.w / 2 + 8 + col * (comp.w - 16) / 3}
                    y={-comp.h / 2 + 8 + row * (comp.h - 16) / 2}
                    width={Math.min(comp.w / 5, 16)} height={Math.min(comp.h / 4, 10)}
                    rx="1" fill={comp.color + '30'} stroke={comp.color + '60'} strokeWidth="0.5"
                  />
                ))
              )}
              <text x="0" y="5" textAnchor="middle" fontSize={comp.h > 50 ? 11 : 8}
                fill={comp.color} fontWeight="800" fontFamily="system-ui">
                {comp.label}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
      </div>
    </div>
  );
}
