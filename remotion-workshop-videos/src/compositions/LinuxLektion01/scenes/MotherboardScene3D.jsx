import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile, Sequence, Img } from 'remotion';
import { colors } from '../../../design/tokens.js';
import { AvatarCard } from '../components/Avatar.jsx';
import { TypewriterText } from '../components/SpeechBubble.jsx';
import {
  CPUDieCore, CPUPinGrid, CPUHeatSpreader, CPUSubstrate, CPUL3Cache, CPUIODie,
  DDR5Chip, RAMStickFull, RAMGoldContacts, RAMSPDChip, RAMTimingController,
  GPUDieChip, GDDR6XChip, GPUVRMPhase, PCIeConnector, GPUDisplayPorts,
  NANDFlash3D, NVMeController, M2FormFactor, DRAMCacheChip,
} from '../components/HardwareSubComponents.jsx';

// ─── TIMING ───────────────────────────────────────────────────────────────────
export const T3D = { platine:0, explode:420, cpu:660, ram:1280, gpu:1870, ssd:2380, os_intro:2850, os_def:3510 };
export const MOTHERBOARD_3D_DURATION = 4250;

const ZONES = {
  cpu: { cx:35, cy:40, w:22, h:28, label:'CPU', icon:'⚡', color:colors.blue   },
  ram: { cx:62, cy:25, w:20, h:35, label:'RAM', icon:'📊', color:colors.green  },
  gpu: { cx:20, cy:70, w:40, h:22, label:'GPU', icon:'🎮', color:colors.purple },
  ssd: { cx:72, cy:65, w:18, h:15, label:'SSD', icon:'💾', color:colors.orange },
};

const MAIN_TITLE = {
  cpu: { title:'CPU — Das Gehirn',         subtitle:'Central Processing Unit' },
  ram: { title:'RAM — Kurzzeitgedächtnis', subtitle:'Random Access Memory'    },
  gpu: { title:'GPU — Die Grafikkarte',    subtitle:'Graphics Processing Unit' },
  ssd: { title:'SSD — Langzeitgedächtnis', subtitle:'Solid State Drive'        },
};
const EXPLANATION = {
  cpu: 'Die CPU berechnet ALLES — jeden Klick, jede Berechnung. Milliarden Operationen pro Sekunde. Ohne CPU kein Computer.',
  ram: 'RAM hält alles bereit was gerade offen ist. Browser, Programme, Dokumente. PC aus → RAM vergisst alles sofort.',
  gpu: 'Tausende parallele Kerne berechnen jedes Pixel. Spiele, Videos, 3D‑Animationen — alles die GPU.',
  ssd: 'Speichert alles dauerhaft — auch nach dem Ausschalten. 35× schneller als alte Festplatten.',
};

// ─── MAIN CARD SVG REPRESENTATIONS ───────────────────────────────────────────
function CPUMainSVG({ w, h }) {
  return (
    <svg viewBox="0 0 300 200" width={w} height={h}>
      <defs>
        <linearGradient id="mainCpuBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b1628" /><stop offset="100%" stopColor="#0a2240" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#mainCpuBg)" />
      <rect x="40" y="20" width="220" height="160" rx="5" fill="#0f1f3d" stroke="#1d4ed8" strokeWidth="1.5" />
      <rect x="55" y="35" width="190" height="130" rx="3" fill="#1a1a2e" stroke="#3b82f6" strokeWidth="0.8" opacity="0.6" />
      {/* 4x2 core grid */}
      {[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]].map(([c,r],i) => (
        <g key={i}>
          <rect x={65+c*45} y={45+r*55} width="38" height="48" rx="3" fill="#1e3a7a" stroke="#3b82f6" strokeWidth="0.8" />
          <text x={84+c*45} y={74+r*55} textAnchor="middle" fontSize="9" fill="#93c5fd" fontFamily="monospace" fontWeight="bold">C{i}</text>
        </g>
      ))}
      <rect x="55" y="155" width="190" height="15" rx="2" fill="#0d2255" />
      <text x="150" y="165" textAnchor="middle" fontSize="7" fill="#60a5fa" fontFamily="monospace" fontWeight="bold">L3 CACHE — 32MB</text>
      <text x="150" y="185" textAnchor="middle" fontSize="8" fill="#1d4ed8" fontFamily="Arial" fontWeight="bold">Intel® Core™ i9-13900K</text>
    </svg>
  );
}

function RAMMainSVG({ w, h }) {
  return (
    <svg viewBox="0 0 300 200" width={w} height={h}>
      <defs>
        <linearGradient id="mainRamBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0b1f0e" /><stop offset="100%" stopColor="#0a2e10" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#mainRamBg)" />
      <rect x="15" y="30" width="270" height="130" rx="4" fill="#0d2e10" stroke="#16a34a" strokeWidth="1.5" />
      {Array.from({length:8},(_,i) => (
        <g key={i}>
          <rect x={22+i*32} y="40" width="26" height="60" rx="2" fill="#0a0a0a" stroke="#22c55e" strokeWidth="0.7" />
          <text x={35+i*32} y="58" textAnchor="middle" fontSize="5" fill="#22c55e" fontFamily="monospace">DDR5</text>
          <text x={35+i*32} y="68" textAnchor="middle" fontSize="4.5" fill="#16a34a" fontFamily="monospace">8Gb</text>
        </g>
      ))}
      <rect x="18" y="145" width="264" height="14" rx="1" fill="#78350f" />
      {Array.from({length:52},(_,i) => <rect key={i} x={20+i*5} y="146" width="3.5" height="12" rx="0.5" fill="#d4a017" opacity="0.9" />)}
      <text x="150" y="185" textAnchor="middle" fontSize="8" fill="#16a34a" fontFamily="Arial" fontWeight="bold">DDR5-6400 16GB</text>
    </svg>
  );
}

function GPUMainSVG({ w, h }) {
  return (
    <svg viewBox="0 0 300 200" width={w} height={h}>
      <defs>
        <linearGradient id="mainGpuBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#12082a" /><stop offset="100%" stopColor="#1a0d3d" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#mainGpuBg)" />
      <rect x="20" y="15" width="260" height="155" rx="5" fill="#1a1030" stroke="#7c3aed" strokeWidth="1.5" />
      {/* SM grid 4x3 */}
      {Array.from({length:12},(_,i) => (
        <rect key={i} x={28+(i%4)*62} y={22+Math.floor(i/4)*48} width="56" height="44" rx="3" fill="#2e1065" stroke="#6d28d9" strokeWidth="0.7" />
      ))}
      <rect x="20" y="173" width="260" height="14" rx="2" fill="#1e1b4b" />
      <text x="150" y="183" textAnchor="middle" fontSize="7" fill="#818cf8" fontFamily="monospace">96MB L2 · 16384 CUDA CORES</text>
      <text x="150" y="195" textAnchor="middle" fontSize="8" fill="#4f46e5" fontFamily="Arial" fontWeight="bold">NVIDIA® RTX 4090 Ada Lovelace</text>
    </svg>
  );
}

function SSDMainSVG({ w, h }) {
  return (
    <svg viewBox="0 0 300 200" width={w} height={h}>
      <defs>
        <linearGradient id="mainSsdBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a0e04" /><stop offset="100%" stopColor="#221408" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#mainSsdBg)" />
      {/* M.2 form factor */}
      <rect x="15" y="25" width="270" height="140" rx="4" fill="#1a1a2e" stroke="#f59e0b" strokeWidth="1.5" />
      {/* Controller */}
      <rect x="25" y="35" width="55" height="55" rx="3" fill="#7c2d12" stroke="#ea580c" strokeWidth="0.8" />
      <text x="52" y="60" textAnchor="middle" fontSize="6.5" fill="#fb923c" fontFamily="monospace" fontWeight="bold">Phison</text>
      <text x="52" y="70" textAnchor="middle" fontSize="6" fill="#f97316" fontFamily="monospace">E26</text>
      {/* NAND chips */}
      {[0,1,2,3].map(i => (
        <g key={i}>
          <rect x={90+i*48} y="35" width="42" height="55" rx="2" fill="#0a0a0a" stroke="#f59e0b" strokeWidth="0.7" />
          <text x={111+i*48} y="58" textAnchor="middle" fontSize="5.5" fill="#f59e0b" fontFamily="monospace">V-NAND</text>
          <text x={111+i*48} y="68" textAnchor="middle" fontSize="5" fill="#d97706" fontFamily="monospace">236L</text>
        </g>
      ))}
      {/* M.2 edge connector */}
      <rect x="20" y="145" width="260" height="16" rx="2" fill="#0d0d0d" />
      {Array.from({length:52},(_,i) => <rect key={i} x={22+i*5} y="146" width="3.5" height="13" rx="0.5" fill="#d4a017" opacity={i===14||i===15?0.1:0.85} />)}
      <text x="150" y="188" textAnchor="middle" fontSize="8" fill="#d97706" fontFamily="Arial" fontWeight="bold">Samsung 990 Pro 2TB NVMe</text>
    </svg>
  );
}

const MAIN_SVG_MAP = { cpu: CPUMainSVG, ram: RAMMainSVG, gpu: GPUMainSVG, ssd: SSDMainSVG };

// ─── SUB-PARTS: SVG components for each hardware piece ───────────────────────
const SUB_PARTS = {
  cpu: [
    { label:'Prozessorkerne',   Component:CPUDieCore,      w:220, h:160, tx:-270, ty:-195, rot:-14 },
    { label:'L3-Cache',         Component:CPUL3Cache,      w:240, h:120, tx:   0, ty:-200, rot:  8 },
    { label:'I/O Die',          Component:CPUIODie,        w:220, h:120, tx: 270, ty:-195, rot: 16 },
    { label:'PCB-Substrat',     Component:CPUSubstrate,    w:200, h:180, tx:-270, ty: 200, rot: 12 },
    { label:'Wärme-Spreader',   Component:CPUHeatSpreader, w:200, h:200, tx:   0, ty: 220, rot: -7 },
    { label:'Pin-Array (LGA)',  Component:CPUPinGrid,      w:200, h:200, tx: 270, ty: 200, rot:-16 },
  ],
  ram: [
    { label:'DDR5-Chip (A)',    Component:DDR5Chip,           w:150, h:200, tx:-250, ty:-200, rot:-11 },
    { label:'Timing-Controller',Component:RAMTimingController,w:160, h:140, tx:   0, ty:-200, rot:  6 },
    { label:'SPD-EEPROM',       Component:RAMSPDChip,         w:130, h:130, tx: 250, ty:-195, rot: 14 },
    { label:'PCB-Platine',      Component:RAMStickFull,       w:280, h: 90, tx:-230, ty: 170, rot:  9 },
    { label:'Gold-Kontakte',    Component:RAMGoldContacts,    w:280, h: 70, tx:   0, ty: 185, rot: -5 },
    { label:'DDR5-Chip (B)',    Component:DDR5Chip,           w:150, h:200, tx: 250, ty: 200, rot:-13 },
  ],
  gpu: [
    { label:'GPU-Die',          Component:GPUDieChip,     w:220, h:180, tx:-270, ty:-200, rot:-15 },
    { label:'GDDR6X-VRAM A',    Component:GDDR6XChip,     w:160, h:160, tx:   0, ty:-210, rot:  7 },
    { label:'VRM-Stufen',       Component:GPUVRMPhase,    w:200, h:130, tx: 270, ty:-195, rot: 15 },
    { label:'PCIe x16 Slot',    Component:PCIeConnector,  w:300, h: 65, tx:-230, ty: 175, rot: 11 },
    { label:'Display-Ports',    Component:GPUDisplayPorts,w:220, h:100, tx:   0, ty: 195, rot: -6 },
    { label:'GDDR6X-VRAM B',    Component:GDDR6XChip,     w:160, h:160, tx: 270, ty: 195, rot:-14 },
  ],
  ssd: [
    { label:'NAND-Flash A',     Component:NANDFlash3D,   w:180, h:160, tx:-260, ty:-195, rot:-12 },
    { label:'NAND-Flash B',     Component:NANDFlash3D,   w:180, h:160, tx:   0, ty:-210, rot:  9 },
    { label:'NVMe-Controller',  Component:NVMeController,w:160, h:150, tx: 260, ty:-195, rot: 13 },
    { label:'M.2 Formfaktor',   Component:M2FormFactor,  w:300, h: 45, tx:-220, ty: 170, rot:  8 },
    { label:'DRAM-Cache',       Component:DRAMCacheChip, w:140, h:130, tx:   0, ty: 190, rot: -7 },
    { label:'PCIe M.2 Kontakte',Component:PCIeConnector, w:300, h: 65, tx: 220, ty: 180, rot:-15 },
  ],
};

// ─── BOARD BACKGROUND ─────────────────────────────────────────────────────────
function BoardBackground({ dimmed }) {
  const frame = useCurrentFrame();
  const drift = dimmed ? 0 : Math.sin(frame * 0.007) * 1.5;
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <Img src={staticFile('images/motherboard.jpg')} style={{
        width:'100%', height:'100%', objectFit:'cover',
        filter:`brightness(${dimmed ? 0.16 : 0.82}) saturate(${dimmed ? 0.35 : 1.2}) contrast(1.1)`,
        transform:`scale(1.04) translate(${drift}%, 0)`,
      }} />
      {dimmed && <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 90% 80% at 22% 50%, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.75) 100%)' }} />}
    </div>
  );
}

function BoardLabels() {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [80, 160], [0, 1], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
  return (
    <>
      {Object.entries(ZONES).map(([id, z], idx) => (
        <div key={id} style={{ position:'absolute', left:`${z.cx}%`, top:`${z.cy}%`, transform:`translate(-50%, calc(-50% + ${Math.sin(frame * 0.04 + idx * 1.4) * 4}px))`, opacity:op, zIndex:5 }}>
          <div style={{ background:z.color, borderRadius:8, padding:'5px 12px', color:'#000', fontSize:13, fontWeight:900, fontFamily:'system-ui', boxShadow:`0 4px 22px ${z.color}99`, whiteSpace:'nowrap' }}>
            {z.icon} {z.label}
          </div>
        </div>
      ))}
    </>
  );
}

// ─── ZONE HIGHLIGHT ───────────────────────────────────────────────────────────
function ZoneHighlight({ id, startFrame, endFrame }) {
  const frame = useCurrentFrame();
  const z = ZONES[id];
  const local = frame - startFrame, dur = endFrame - startFrame;
  if (local < 0 || local > dur) return null;
  const fadeIn  = interpolate(local, [0, 20], [0, 1], { extrapolateRight:'clamp' });
  const fadeOut = interpolate(local, [dur - 15, dur], [1, 0], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
  const op = Math.min(fadeIn, fadeOut);
  const pulse = 0.6 + Math.sin(frame * 0.09) * 0.4;
  const lift  = Math.min(1, spring({ frame:local, fps:30, config:{ damping:11, stiffness:55 } }));
  const dim   = interpolate(lift, [0, 1], [1.0, 0.15]);
  const flash = interpolate(local, [0, 6, 25], [0, 1, 0], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
  const left = (z.cx - z.w/2)/100 * 1280, top = (z.cy - z.h/2)/100 * 720;
  const w = z.w/100 * 1280, h = z.h/100 * 720;
  const corners = [
    { top:-3, left:-3,   borderTop:`3px solid ${z.color}`, borderLeft:`3px solid ${z.color}` },
    { top:-3, right:-3,  borderTop:`3px solid ${z.color}`, borderRight:`3px solid ${z.color}` },
    { bottom:-3, left:-3,  borderBottom:`3px solid ${z.color}`, borderLeft:`3px solid ${z.color}` },
    { bottom:-3, right:-3, borderBottom:`3px solid ${z.color}`, borderRight:`3px solid ${z.color}` },
  ];
  return (
    <div style={{ position:'absolute', left, top, width:w, height:h, zIndex:5 }}>
      <div style={{ position:'absolute', inset:-24, borderRadius:20, background:`radial-gradient(ellipse at center, ${z.color}99 0%, transparent 68%)`, opacity:flash }} />
      <div style={{ position:'absolute', inset:0, border:`2px solid ${z.color}`, borderRadius:8, background:`${z.color}18`, boxShadow:`0 0 22px ${z.color}77, 0 0 55px ${z.color}33`, opacity:op * pulse * dim }}>
        {corners.map((s, i) => <div key={i} style={{ position:'absolute', width:14, height:14, ...s }} />)}
      </div>
      <div style={{ position:'absolute', top:-30, left:'50%', transform:'translateX(-50%)', background:z.color, color:'#000', borderRadius:6, padding:'3px 10px', fontSize:11, fontWeight:900, fontFamily:'system-ui', whiteSpace:'nowrap', opacity:op * interpolate(lift, [0, 0.5], [1, 0], { extrapolateRight:'clamp' }) }}>
        {z.icon} {z.label}
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT CARD (before explosion) ───────────────────────────────────
function MainCard({ id, zoomProg, globalFP, frame }) {
  const z = ZONES[id];
  const t = MAIN_TITLE[id];
  const boardCX = (z.cx / 100) * 1280, boardCY = (z.cy / 100) * 720;
  const LARGE_W = 380, LARGE_H = 240;
  const LARGE_CX = 820, LARGE_CY = 330;
  const cardW = interpolate(zoomProg, [0,1], [28, LARGE_W]);
  const cardH = interpolate(zoomProg, [0,1], [18, LARGE_H]);
  const cardLeft = interpolate(zoomProg, [0,1], [boardCX - 14, LARGE_CX - LARGE_W/2]);
  const cardTop  = interpolate(zoomProg, [0,1], [boardCY - 9,  LARGE_CY - LARGE_H/2]);
  const rotY = globalFP < 0.2 ? Math.sin(frame * 0.022) * 7 * zoomProg : 0;
  const rotX = globalFP < 0.2 ? Math.sin(frame * 0.014) * 4 * zoomProg : 0;
  const glow = 0.4 + Math.sin(frame * 0.07) * 0.6;
  const cardOp = interpolate(globalFP, [0, 0.35], [1, 0], { extrapolateRight:'clamp' });
  const SvgComp = MAIN_SVG_MAP[id];

  return (
    <div style={{ position:'absolute', left:cardLeft, top:cardTop, width:cardW, height:cardH, zIndex:20, perspective:'900px', opacity:cardOp }}>
      <div style={{ width:'100%', height:'100%', transform:`rotateY(${rotY}deg) rotateX(${rotX}deg)`, transformStyle:'preserve-3d', borderRadius:18, overflow:'hidden', border:`2.5px solid ${z.color}`, boxShadow:`0 0 ${25 + glow*30}px ${z.color}66, 0 20px 60px rgba(0,0,0,0.9)` }}>
        <SvgComp w={cardW} h={cardH} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 55%, rgba(0,0,0,0.85) 100%)' }} />
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'24px 16px 12px' }}>
          <div style={{ color:z.color, fontSize:Math.max(9, 20*(cardW/LARGE_W)), fontWeight:900, fontFamily:'system-ui', lineHeight:1.1 }}>{t.title}</div>
          <div style={{ color:'rgba(255,255,255,0.4)', fontSize:Math.max(7, 9*(cardW/LARGE_W)), fontFamily:'system-ui', textTransform:'uppercase', letterSpacing:2, marginTop:3 }}>{t.subtitle}</div>
        </div>
        <div style={{ position:'absolute', top:12, right:12, background:z.color, color:'#000', borderRadius:8, padding:'4px 11px', fontSize:12, fontWeight:900, fontFamily:'system-ui' }}>{id.toUpperCase()}</div>
      </div>
    </div>
  );
}

// ─── EXPLODED PIECES — each rendered as a real SVG sub-component ──────────────
function ExplodedPieces({ id, startFrame, endFrame, assembleStart }) {
  const frame = useCurrentFrame();
  const z = ZONES[id];
  const local = frame - startFrame;
  const dur = endFrame - startFrame;
  if (local < 0 || local > dur) return null;

  const EXPLODE_START = 65;
  const explodeSp  = Math.min(1, spring({ frame:Math.max(0, local - EXPLODE_START), fps:30, config:{ damping:10, stiffness:46, mass:2.0 } }));
  const assembleSp = Math.min(1, spring({ frame:Math.max(0, local - assembleStart), fps:30, config:{ damping:13, stiffness:65 } }));

  if (explodeSp < 0.04) return null;

  const ASSEMBLE_X = 820, ASSEMBLE_Y = 330;

  return (
    <>
      {SUB_PARTS[id].map((part, i) => {
        const stagger = i * 9;
        const pSp = Math.min(1, spring({ frame:Math.max(0, local - EXPLODE_START - stagger), fps:30, config:{ damping:10, stiffness:44, mass:2.1 } }));
        const aSp = Math.min(1, spring({ frame:Math.max(0, local - (assembleStart - stagger/2)), fps:30, config:{ damping:13, stiffness:68 } }));
        const fp = Math.max(0, Math.min(1, pSp - aSp));

        const left = interpolate(fp, [0,1], [ASSEMBLE_X - part.w/2, ASSEMBLE_X - part.w/2 + part.tx]);
        const top  = interpolate(fp, [0,1], [ASSEMBLE_Y - part.h/2, ASSEMBLE_Y - part.h/2 + part.ty]);
        const scale = interpolate(fp, [0,1], [0.08, 1.0]);

        const rotY = fp * Math.sin(frame * 0.022 + i * 0.8) * 28;
        const rotX = fp * Math.cos(frame * 0.016 + i * 0.6) * 18;
        const rot  = interpolate(fp, [0,1], [0, part.rot]);

        const labelOp = interpolate(fp, [0.55, 1.0], [0, 1], { extrapolateRight:'clamp' });
        const glow = 0.3 + Math.sin(frame * 0.08 + i) * 0.7;
        const glowAlpha = Math.round((0.4 + glow * 0.4) * 255).toString(16).padStart(2, '0');

        return (
          <div key={i} style={{
            position:'absolute',
            left, top,
            width:part.w, height:part.h,
            zIndex:25,
            perspective:'700px',
          }}>
            <div style={{
              width:'100%', height:'100%',
              transform:`scale(${scale}) rotateY(${rotY}deg) rotateX(${rotX}deg) rotate(${rot}deg)`,
              transformStyle:'preserve-3d',
              transformOrigin:'center center',
              borderRadius:10,
              overflow:'hidden',
              border:`2px solid ${z.color}`,
              boxShadow:`0 0 ${16 + glow*22}px ${z.color}${glowAlpha}, 0 ${8+fp*20}px ${15+fp*35}px rgba(0,0,0,0.92)`,
            }}>
              <part.Component w={part.w} h={part.h} />
              {/* Subtle color accent overlay matching the zone color */}
              <div style={{ position:'absolute', inset:0, background:`linear-gradient(135deg, ${z.color}12 0%, transparent 60%)`, pointerEvents:'none' }} />
              <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:z.color, opacity:0.7 }} />
            </div>

            <div style={{
              position:'absolute',
              bottom:-26,
              left:'50%',
              transform:'translateX(-50%)',
              opacity:labelOp,
              whiteSpace:'nowrap',
              zIndex:30,
            }}>
              <div style={{
                background:z.color, color:'#000',
                borderRadius:7, padding:'3px 10px',
                fontSize:10, fontWeight:900, fontFamily:'system-ui',
                boxShadow:`0 2px 12px ${z.color}99`,
              }}>
                {part.label}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

// ─── COMBINED SCENE PER COMPONENT ────────────────────────────────────────────
function ComponentScene({ id, startFrame, endFrame }) {
  const frame = useCurrentFrame();
  const local = frame - startFrame, dur = endFrame - startFrame;
  if (local < 0 || local > dur) return null;

  const ZOOM_OUT_START  = dur - 42;
  const ASSEMBLE_START  = dur - 90;

  const zoomInSp  = Math.min(1, spring({ frame:local, fps:30, config:{ damping:13, stiffness:68, mass:1.2 } }));
  const zoomOutSp = Math.min(1, spring({ frame:Math.max(0, local - ZOOM_OUT_START), fps:30, config:{ damping:13, stiffness:80 } }));
  const zoomProg  = local < ZOOM_OUT_START ? Math.min(1, zoomInSp) : Math.max(0, 1 - zoomOutSp);

  const explodeSp  = Math.min(1, spring({ frame:Math.max(0, local - 65), fps:30, config:{ damping:10, stiffness:46, mass:2.0 } }));
  const assembleSp = Math.min(1, spring({ frame:Math.max(0, local - ASSEMBLE_START), fps:30, config:{ damping:13, stiffness:65 } }));
  const globalFP = Math.max(0, Math.min(1, explodeSp - assembleSp));

  return (
    <>
      <MainCard id={id} zoomProg={zoomProg} globalFP={globalFP} frame={frame} />
      <ExplodedPieces id={id} startFrame={startFrame} endFrame={endFrame} assembleStart={ASSEMBLE_START} />
    </>
  );
}

// ─── EXPLANATION PANEL ────────────────────────────────────────────────────────
function ExplanationPanel({ id, startFrame, endFrame }) {
  const frame = useCurrentFrame();
  const z = ZONES[id];
  const t = MAIN_TITLE[id];
  const local = frame - startFrame, dur = endFrame - startFrame;
  if (local < 0 || local > dur) return null;
  const slideIn = spring({ frame:Math.max(0, local - 20), fps:30, config:{ damping:14, stiffness:78 } });
  const op = interpolate(local, [0, 30, dur - 28, dur], [0, 1, 1, 0], { extrapolateLeft:'clamp', extrapolateRight:'clamp' });
  return (
    <div style={{ position:'absolute', left:24, top:110, width:385, zIndex:15, opacity:op, transform:`translateX(${(1-slideIn)*-65}px)` }}>
      <div style={{ background:'rgba(3,6,16,0.93)', border:`2px solid ${z.color}`, borderRadius:18, padding:'18px 22px 20px', boxShadow:`0 10px 55px rgba(0,0,0,0.9), 0 0 0 1px ${z.color}22` }}>
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:14 }}>
          <div style={{ width:44, height:44, borderRadius:10, flexShrink:0, background:`linear-gradient(135deg, ${z.color}, ${z.color}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, boxShadow:`0 4px 18px ${z.color}66` }}>{ZONES[id].icon}</div>
          <div>
            <div style={{ color:z.color, fontSize:16, fontWeight:900, fontFamily:'system-ui', lineHeight:1.2 }}>{t.title}</div>
            <div style={{ color:'rgba(255,255,255,0.35)', fontSize:10, fontFamily:'system-ui', textTransform:'uppercase', letterSpacing:1.5, marginTop:2 }}>{t.subtitle}</div>
          </div>
        </div>
        <div style={{ height:1, background:`linear-gradient(90deg, ${z.color}66, transparent)`, marginBottom:14 }} />
        <TypewriterText text={EXPLANATION[id]} startFrame={startFrame + 60} color="rgba(255,255,255,0.86)" fontSize={14} />
        <div style={{ height:2, marginTop:14, borderRadius:1, background:`linear-gradient(90deg, ${z.color}, transparent)`, opacity:0.45 + Math.sin(frame * 0.06) * 0.55 }} />
      </div>
    </div>
  );
}

// ─── OS LAYERS ────────────────────────────────────────────────────────────────
function OSLayers3D({ startFrame }) {
  const frame = useCurrentFrame(), local = Math.max(0, frame - startFrame);
  const layers = [
    { label:'Deine Programme', sub:'Browser · Spiele · Office · Musik', color:colors.orange, icon:'📱' },
    { label:'Linux Betriebssystem', sub:'Das Herzstück — koordiniert alles', color:colors.blue, icon:'🐧' },
    { label:'Hardware', sub:'CPU · RAM · GPU · SSD · Netzteil', color:colors.green, icon:'⚙️' },
  ];
  return (
    <div style={{ perspective:'600px', width:'100%' }}>
      <div style={{ display:'flex', flexDirection:'column', gap:12, transform:`rotateX(${10 - Math.sin(frame * 0.012) * 4}deg)`, transformStyle:'preserve-3d' }}>
        {layers.map((layer, i) => {
          const ll = Math.max(0, local - i * 28);
          const sc = spring({ frame:ll, fps:30, config:{ damping:14, stiffness:140 } });
          const op = interpolate(ll, [0, 15], [0, 1], { extrapolateRight:'clamp' });
          return (
            <div key={i} style={{ opacity:op, transform:`translateZ(${i*-8}px) scaleX(${sc})`, transformOrigin:'left center', background:`linear-gradient(135deg, ${layer.color}18, rgba(10,12,28,0.95))`, border:`2px solid ${layer.color}`, borderRadius:14, padding:'14px 20px', display:'flex', alignItems:'center', gap:16, boxShadow:`0 ${4+i*4}px ${18+i*10}px ${layer.color}22` }}>
              <span style={{ fontSize:26 }}>{layer.icon}</span>
              <div style={{ flex:1 }}>
                <div style={{ color:layer.color, fontSize:16, fontWeight:800, fontFamily:'system-ui' }}>{layer.label}</div>
                <div style={{ color:'rgba(255,255,255,0.4)', fontSize:11, fontFamily:'system-ui', marginTop:2 }}>{layer.sub}</div>
              </div>
              {i === 1 && <div style={{ background:colors.blue, color:'#000', borderRadius:6, padding:'2px 10px', fontSize:11, fontWeight:900, fontFamily:'system-ui' }}>LINUX</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export function MotherboardScene3D() {
  const frame = useCurrentFrame();
  const activeZone =
    frame >= T3D.cpu      && frame < T3D.ram      ? 'cpu'  :
    frame >= T3D.ram      && frame < T3D.gpu       ? 'ram'  :
    frame >= T3D.gpu      && frame < T3D.ssd       ? 'gpu'  :
    frame >= T3D.ssd      && frame < T3D.os_intro  ? 'ssd'  :
    frame >= T3D.os_intro                           ? 'os'   : 'overview';

  const isDimmed = activeZone !== 'overview';
  const progressWidth = interpolate(frame, [0, MOTHERBOARD_3D_DURATION], [0, 100]);
  const titleOpacity  = interpolate(frame, [0, 20], [0, 1], { extrapolateRight:'clamp' });
  const currentTitle  = activeZone === 'cpu' ? '⚡ CPU — Das Gehirn' : activeZone === 'ram' ? '📊 RAM — Kurzzeitgedächtnis' : activeZone === 'gpu' ? '🎮 GPU — Die Grafikkarte' : activeZone === 'ssd' ? '💾 SSD — Langzeitgedächtnis' : activeZone === 'os' ? '🐧 Betriebssystem' : 'Was steckt im Computer?';

  return (
    <AbsoluteFill style={{ background:'#060810' }}>

      {/* ── Audio ── */}
      <Sequence from={T3D.platine}  durationInFrames={406}><Audio src={staticFile('audio/01-alex-platine.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.explode}  durationInFrames={217}><Audio src={staticFile('audio/01-alex-explode.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.cpu}      durationInFrames={599}><Audio src={staticFile('audio/01-cpu-erklaerung.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.ram}      durationInFrames={570}><Audio src={staticFile('audio/01-ram-erklaerung.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.gpu}      durationInFrames={491}><Audio src={staticFile('audio/01-gpu-erklaerung.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.ssd}      durationInFrames={455}><Audio src={staticFile('audio/01-ssd-erklaerung.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.os_intro} durationInFrames={631}><Audio src={staticFile('audio/01-alex-betriebssystem.mp3')} startFrom={0} /></Sequence>
      <Sequence from={T3D.os_def}   durationInFrames={700}><Audio src={staticFile('audio/01-betriebssystem-definition.mp3')} startFrom={0} /></Sequence>

      <BoardBackground dimmed={isDimmed} />
      {activeZone === 'overview' && <BoardLabels />}

      <ZoneHighlight id="cpu" startFrame={T3D.cpu}  endFrame={T3D.ram}      />
      <ZoneHighlight id="ram" startFrame={T3D.ram}  endFrame={T3D.gpu}      />
      <ZoneHighlight id="gpu" startFrame={T3D.gpu}  endFrame={T3D.ssd}      />
      <ZoneHighlight id="ssd" startFrame={T3D.ssd}  endFrame={T3D.os_intro} />

      <ComponentScene id="cpu" startFrame={T3D.cpu}  endFrame={T3D.ram}      />
      <ComponentScene id="ram" startFrame={T3D.ram}  endFrame={T3D.gpu}      />
      <ComponentScene id="gpu" startFrame={T3D.gpu}  endFrame={T3D.ssd}      />
      <ComponentScene id="ssd" startFrame={T3D.ssd}  endFrame={T3D.os_intro} />

      <ExplanationPanel id="cpu" startFrame={T3D.cpu}  endFrame={T3D.ram}      />
      <ExplanationPanel id="ram" startFrame={T3D.ram}  endFrame={T3D.gpu}      />
      <ExplanationPanel id="gpu" startFrame={T3D.gpu}  endFrame={T3D.ssd}      />
      <ExplanationPanel id="ssd" startFrame={T3D.ssd}  endFrame={T3D.os_intro} />

      {activeZone === 'overview' && (
        <div style={{ position:'absolute', bottom:78, right:28, width:380, zIndex:15, opacity:interpolate(frame, [12, 40], [0, 1], { extrapolateRight:'clamp' }) }}>
          <div style={{ background:'rgba(3,6,16,0.92)', border:`2px solid ${colors.blue}`, borderRadius:16, padding:'16px 20px', boxShadow:`0 8px 40px rgba(0,0,0,0.85)` }}>
            <TypewriterText text={frame < T3D.explode ? 'Das ist eine echte Hauptplatine — das Herz jedes Computers. Jeder Teil hat eine ganz bestimmte Aufgabe.' : 'Ich hole jetzt jeden Teil raus — und zeige was drin steckt!'} startFrame={frame < T3D.explode ? 15 : T3D.explode + 5} color="rgba(255,255,255,0.88)" fontSize={14} />
          </div>
        </div>
      )}

      {activeZone === 'os' && (
        <>
          <div style={{ position:'absolute', left:'50%', top:'42%', transform:'translate(-50%,-50%)', width:620, zIndex:15, opacity:interpolate(frame, [T3D.os_intro, T3D.os_intro+35], [0,1], { extrapolateRight:'clamp' }) }}>
            <OSLayers3D startFrame={T3D.os_intro + 20} />
          </div>
          <div style={{ position:'absolute', bottom:38, left:'50%', transform:'translateX(-50%)', width:620, zIndex:15, opacity:interpolate(frame, [T3D.os_intro+30, T3D.os_intro+55], [0,1], { extrapolateRight:'clamp' }) }}>
            <div style={{ background:'rgba(3,6,16,0.92)', border:`2px solid ${colors.blue}`, borderRadius:14, padding:'14px 20px', boxShadow:`0 8px 40px rgba(0,0,0,0.85)` }}>
              <TypewriterText text={frame >= T3D.os_def ? 'Linux ist genau dieses Betriebssystem — kostenlos, Open Source, auf 96% aller Server weltweit.' : 'Alle Teile sind da. Aber wer koordiniert sie? Wer sagt der CPU was zu rechnen ist? Das Betriebssystem!'} startFrame={frame >= T3D.os_def ? T3D.os_def+5 : T3D.os_intro+35} color="rgba(255,255,255,0.88)" fontSize={14} />
            </div>
          </div>
        </>
      )}

      <div style={{ position:'absolute', bottom:18, left:22, zIndex:25, opacity:interpolate(frame, [10, 35], [0, 1], { extrapolateRight:'clamp' }) }}>
        <AvatarCard type="alex" speaking={true} size={88} />
      </div>

      <div style={{ position:'absolute', top:0, left:0, right:0, height:4, background:'rgba(255,255,255,0.08)', zIndex:30 }}>
        <div style={{ height:'100%', width:`${progressWidth}%`, background:`linear-gradient(90deg, ${colors.blue}, ${colors.purple})`, boxShadow:`0 0 10px ${colors.blue}` }} />
      </div>
      <div style={{ position:'absolute', top:12, left:40, zIndex:30, opacity:titleOpacity, display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ width:30, height:30, borderRadius:'50%', background:colors.blue, color:'#000', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:900, fontFamily:'system-ui' }}>2</div>
        <span style={{ color:'rgba(255,255,255,0.9)', fontSize:15, fontWeight:700, fontFamily:'system-ui' }}>{currentTitle}</span>
      </div>
    </AbsoluteFill>
  );
}
