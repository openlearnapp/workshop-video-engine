/**
 * Hardware3DExplode — photorealistic 3D hardware explosion using @remotion/three
 *
 * Each component (CPU, RAM, GPU, SSD) lifts off a motherboard plane,
 * then splits into 6 realistic sub-pieces that tumble in 3D space.
 * Lighting: key + fill + rim creates the "studio product shot" look.
 */

import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useMemo } from 'react';
import * as THREE from 'three';

// ─── COMPONENT DEFINITIONS ────────────────────────────────────────────────────
// Each piece: w/h/d = box size, mat = material props, tx/ty/tz = explosion target

const COMPONENTS = {
  cpu: {
    label: 'CPU', subtitle: 'Intel Core i9-13900K',
    baseColor: '#1d4ed8', accentColor: '#60a5fa',
    body: { w: 2.2, h: 2.2, d: 0.14, color: '#c0c0c0', metalness: 0.95, roughness: 0.08 },
    pieces: [
      { label: 'Prozessorkerne', w: 1.6, h: 1.4, d: 0.12, color: '#1a2540', metalness: 0.3,  roughness: 0.65, tx:-2.6, ty: 1.9, tz: 1.2, rx: 0.3, ry:-0.4, rz: 0.15 },
      { label: 'L3-Cache',       w: 2.2, h: 0.5, d: 0.08, color: '#0d2255', metalness: 0.15, roughness: 0.7,  tx: 0,   ty: 2.5, tz: 0.8, rx:-0.2, ry: 0.5, rz:-0.1 },
      { label: 'I/O Die',        w: 1.4, h: 1.0, d: 0.10, color: '#0f1a30', metalness: 0.25, roughness: 0.6,  tx: 2.6, ty: 1.9, tz: 1.4, rx: 0.4, ry: 0.3, rz: 0.2 },
      { label: 'PCB-Substrat',   w: 2.2, h: 2.2, d: 0.08, color: '#0d3a1a', metalness: 0.05, roughness: 0.92, tx:-2.6, ty:-1.9, tz: 0.6, rx:-0.3, ry:-0.2, rz:-0.15 },
      { label: 'Wärme-Spreader', w: 2.0, h: 2.0, d: 0.05, color: '#d0d0d0', metalness: 0.92, roughness: 0.06, tx: 0,   ty:-2.5, tz: 1.6, rx: 0.15,ry:-0.5, rz: 0.05 },
      { label: 'Pin-Array LGA',  w: 2.2, h: 2.2, d: 0.18, color: '#1a3520', metalness: 0.2,  roughness: 0.85, tx: 2.6, ty:-1.9, tz: 1.0, rx:-0.4, ry: 0.4, rz:-0.2 },
    ],
  },
  ram: {
    label: 'RAM', subtitle: 'Samsung DDR5-6400 16GB',
    baseColor: '#16a34a', accentColor: '#4ade80',
    body: { w: 4.0, h: 0.85, d: 0.10, color: '#0d3a1a', metalness: 0.05, roughness: 0.88 },
    pieces: [
      { label: 'DDR5-Chip A',     w: 0.7, h: 0.9, d: 0.14, color: '#0a0a0a', metalness: 0.55, roughness: 0.3,  tx:-2.8, ty: 2.0, tz: 1.2, rx: 0.3, ry:-0.5, rz: 0.1  },
      { label: 'Timing-Ctrl',     w: 1.2, h: 1.0, d: 0.12, color: '#0d0d0d', metalness: 0.6,  roughness: 0.25, tx: 0,   ty: 2.4, tz: 1.0, rx:-0.2, ry: 0.4, rz:-0.15 },
      { label: 'SPD-EEPROM',      w: 0.9, h: 0.9, d: 0.12, color: '#111',    metalness: 0.5,  roughness: 0.35, tx: 2.8, ty: 2.0, tz: 1.4, rx: 0.4, ry: 0.3, rz: 0.2  },
      { label: 'PCB-Platine',     w: 4.2, h: 0.7, d: 0.08, color: '#0d3a1a', metalness: 0.05, roughness: 0.9,  tx: 0,   ty:-1.6, tz: 0.8, rx:-0.15,ry: 0.0, rz: 0.05 },
      { label: 'Gold-Kontakte',   w: 3.8, h: 0.25,d: 0.04, color: '#d4a017', metalness: 1.0,  roughness: 0.05, tx: 0,   ty:-2.4, tz: 1.0, rx: 0.1, ry: 0.0, rz: 0.0  },
      { label: 'DDR5-Chip B',     w: 0.7, h: 0.9, d: 0.14, color: '#0a0a0a', metalness: 0.55, roughness: 0.3,  tx:-2.8, ty:-2.0, tz: 1.5, rx:-0.3, ry:-0.4, rz:-0.1 },
    ],
  },
  gpu: {
    label: 'GPU', subtitle: 'NVIDIA RTX 4090 Ada',
    baseColor: '#7c3aed', accentColor: '#a78bfa',
    body: { w: 4.2, h: 1.8, d: 0.16, color: '#1a1030', metalness: 0.3, roughness: 0.7 },
    pieces: [
      { label: 'GPU-Die',      w: 2.2, h: 2.0, d: 0.12, color: '#0d0a1a', metalness: 0.3,  roughness: 0.6,  tx:-2.6, ty: 2.0, tz: 1.4, rx: 0.3, ry:-0.4, rz: 0.15 },
      { label: 'GDDR6X VRAM', w: 1.4, h: 1.4, d: 0.12, color: '#0a0a0a', metalness: 0.55, roughness: 0.3,  tx: 0,   ty: 2.5, tz: 1.2, rx:-0.2, ry: 0.5, rz:-0.1 },
      { label: 'VRM-Stufen',   w: 1.8, h: 1.2, d: 0.14, color: '#1a0d2e', metalness: 0.2,  roughness: 0.75, tx: 2.6, ty: 2.0, tz: 1.6, rx: 0.4, ry: 0.3, rz: 0.2  },
      { label: 'PCIe x16',     w: 3.8, h: 0.22,d: 0.06, color: '#d4a017', metalness: 1.0,  roughness: 0.05, tx:-2.2, ty:-1.8, tz: 0.8, rx:-0.2, ry: 0.0, rz: 0.05 },
      { label: 'Display-Ports',w: 2.4, h: 0.8, d: 0.3,  color: '#1a1a1a', metalness: 0.8,  roughness: 0.15, tx: 0,   ty:-2.4, tz: 1.4, rx: 0.15,ry:-0.3, rz: 0.05 },
      { label: 'GDDR6X B',     w: 1.4, h: 1.4, d: 0.12, color: '#0a0a0a', metalness: 0.55, roughness: 0.3,  tx: 2.6, ty:-2.0, tz: 1.2, rx:-0.4, ry: 0.4, rz:-0.2  },
    ],
  },
  ssd: {
    label: 'SSD', subtitle: 'Samsung 990 Pro 2TB NVMe',
    baseColor: '#f59e0b', accentColor: '#fcd34d',
    body: { w: 4.4, h: 0.45, d: 0.08, color: '#1a1a2e', metalness: 0.1, roughness: 0.85 },
    pieces: [
      { label: 'NAND-Flash A',  w: 1.4, h: 1.2, d: 0.14, color: '#0a0a0a', metalness: 0.5,  roughness: 0.3,  tx:-2.6, ty: 2.0, tz: 1.4, rx: 0.3, ry:-0.4, rz: 0.15 },
      { label: 'NAND-Flash B',  w: 1.4, h: 1.2, d: 0.14, color: '#0a0a0a', metalness: 0.5,  roughness: 0.3,  tx: 0,   ty: 2.5, tz: 1.0, rx:-0.2, ry: 0.5, rz:-0.1  },
      { label: 'NVMe-Controller',w:1.2, h: 1.2, d: 0.14, color: '#111',    metalness: 0.55, roughness: 0.28, tx: 2.6, ty: 2.0, tz: 1.6, rx: 0.4, ry: 0.3, rz: 0.2  },
      { label: 'M.2 Platine',   w: 4.6, h: 0.4, d: 0.06, color: '#0d1a2e', metalness: 0.1,  roughness: 0.88, tx: 0,   ty:-1.5, tz: 0.8, rx:-0.1, ry: 0.0, rz: 0.0  },
      { label: 'M.2 Kontakte',  w: 3.6, h: 0.18,d: 0.04, color: '#d4a017', metalness: 1.0,  roughness: 0.05, tx: 0,   ty:-2.2, tz: 1.0, rx: 0.05,ry: 0.0, rz: 0.0  },
      { label: 'DRAM-Cache',    w: 1.0, h: 1.0, d: 0.12, color: '#0a0a0a', metalness: 0.5,  roughness: 0.3,  tx: 2.6, ty:-2.0, tz: 1.4, rx:-0.4, ry: 0.4, rz:-0.2  },
    ],
  },
};

// ─── 3D: ONE SUB-PIECE ───────────────────────────────────────────────────────
function SubPiece({ piece, idx, frame, fps, explodeStart, assembleStart, accentColor }) {
  const stagger = idx * 7;
  const pSp = Math.min(1, spring({
    frame: Math.max(0, frame - explodeStart - stagger),
    fps, config: { damping: 9, stiffness: 38, mass: 2.4 },
  }));
  const aSp = Math.min(1, spring({
    frame: Math.max(0, frame - assembleStart + stagger / 2),
    fps, config: { damping: 12, stiffness: 62 },
  }));
  const fp = Math.max(0, Math.min(1, pSp - aSp));

  const t = frame * 0.022;
  const x = fp * piece.tx;
  const y = fp * piece.ty;
  const z = fp * piece.tz;
  const rx = fp * (piece.rx + Math.sin(t + idx * 0.7) * 0.35);
  const ry = fp * (piece.ry + Math.sin(t * 1.4 + idx * 1.1) * 0.45);
  const rz = fp * (piece.rz + Math.cos(t * 0.9 + idx * 0.5) * 0.2);
  const sc = interpolate(fp, [0, 0.12, 1], [0, 0.4, 1]);
  const emissiveInt = fp * 0.25;

  // PCB trace layer on top of chip
  const hasSurface = piece.color !== '#d4a017';

  return (
    <group position={[x, y, z]} rotation={[rx, ry, rz]} scale={sc}>
      {/* Main chip body */}
      <mesh>
        <boxGeometry args={[piece.w, piece.h, piece.d]} />
        <meshPhysicalMaterial
          color={piece.color}
          metalness={piece.metalness}
          roughness={piece.roughness}
          emissive={accentColor}
          emissiveIntensity={emissiveInt}
          clearcoat={piece.metalness > 0.7 ? 1.0 : 0.2}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {/* Circuit surface detail layer */}
      {hasSurface && (
        <mesh position={[0, 0, piece.d / 2 + 0.003]}>
          <planeGeometry args={[piece.w * 0.94, piece.h * 0.94]} />
          <meshStandardMaterial
            color={accentColor}
            metalness={0.6}
            roughness={0.4}
            transparent
            opacity={0.12 + fp * 0.08}
          />
        </mesh>
      )}
      {/* Edge glow rim */}
      <mesh>
        <boxGeometry args={[piece.w + 0.02, piece.h + 0.02, piece.d + 0.001]} />
        <meshStandardMaterial
          color={accentColor}
          transparent
          opacity={fp * 0.18}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

// ─── 3D: MAIN COMPONENT BODY ──────────────────────────────────────────────────
function ComponentBody({ comp, frame, fps, liftStart, liftEnd }) {
  const liftSp = Math.min(1, spring({
    frame: Math.max(0, frame - liftStart),
    fps, config: { damping: 12, stiffness: 60, mass: 1.5 },
  }));
  const returnSp = Math.min(1, spring({
    frame: Math.max(0, frame - liftEnd),
    fps, config: { damping: 13, stiffness: 55, mass: 1.5 },
  }));
  const liftProg = Math.max(0, liftSp - returnSp);

  const z = liftProg * 0.8;
  const t = frame * 0.018;
  const ry = Math.sin(t) * 0.06 * liftProg;
  const rx = Math.cos(t * 0.7) * 0.03 * liftProg;
  const bodyOp = interpolate(liftProg, [0.35, 0.65], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const b = comp.body;
  return (
    <group position={[0, 0, z]} rotation={[rx, ry, 0]}>
      <mesh>
        <boxGeometry args={[b.w, b.h, b.d]} />
        <meshPhysicalMaterial
          color={b.color}
          metalness={b.metalness}
          roughness={b.roughness}
          transparent
          opacity={bodyOp}
          clearcoat={b.metalness > 0.5 ? 0.8 : 0.1}
          clearcoatRoughness={0.15}
        />
      </mesh>
      {/* Label surface engraving on top face */}
      <mesh position={[0, 0, b.d / 2 + 0.002]}>
        <planeGeometry args={[b.w * 0.85, b.h * 0.65]} />
        <meshStandardMaterial
          color={comp.accentColor}
          transparent
          opacity={0.08 * bodyOp}
        />
      </mesh>
    </group>
  );
}

// ─── 3D: MOTHERBOARD PLANE ───────────────────────────────────────────────────
function MotherboardPlane({ dimmed }) {
  const dim = dimmed ? 0.12 : 0.55;
  return (
    <mesh position={[0, 0, -0.6]} rotation={[0, 0, 0]}>
      <planeGeometry args={[14, 8]} />
      <meshPhysicalMaterial
        color="#0a2010"
        metalness={0.08}
        roughness={0.88}
        transparent
        opacity={dim}
      />
    </mesh>
  );
}

// ─── 3D: PCB GRID LINES ───────────────────────────────────────────────────────
function PCBGridLines({ visible }) {
  if (!visible) return null;
  const lines = useMemo(() => {
    const pts = [];
    for (let x = -6; x <= 6; x += 1.4) {
      pts.push(<line key={`v${x}`}>
        <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(x, -4, -0.59), new THREE.Vector3(x, 4, -0.59)
        ])} />
        <lineBasicMaterial attach="material" color="#1a4020" transparent opacity={0.35} />
      </line>);
    }
    for (let y = -3.5; y <= 3.5; y += 1.4) {
      pts.push(<line key={`h${y}`}>
        <bufferGeometry attach="geometry" {...new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-7, y, -0.59), new THREE.Vector3(7, y, -0.59)
        ])} />
        <lineBasicMaterial attach="material" color="#1a4020" transparent opacity={0.35} />
      </line>);
    }
    return pts;
  }, []);
  return <group>{lines}</group>;
}

// ─── 3D: LIGHTING SETUP ──────────────────────────────────────────────────────
function Lighting({ accentColor }) {
  return (
    <>
      {/* Base ambient */}
      <ambientLight intensity={0.22} color="#1a2040" />
      {/* Key light — warm top-right */}
      <directionalLight position={[6, 9, 7]} intensity={2.2} color="#fff5e8" />
      {/* Fill light — cool left */}
      <directionalLight position={[-5, 2, 4]} intensity={0.6} color="#a0c8ff" />
      {/* Rim light — back */}
      <directionalLight position={[0, -4, -6]} intensity={0.8} color="#4060c0" />
      {/* Accent point light matching component color */}
      <pointLight position={[0, 0, 5]} intensity={1.8} color={accentColor} distance={12} decay={1.8} />
      {/* Floor bounce */}
      <pointLight position={[0, -6, 2]} intensity={0.5} color="#203040" distance={14} decay={2} />
    </>
  );
}

// ─── 3D SCENE CONTENTS ───────────────────────────────────────────────────────
function SceneContents({ compId, frame, fps, explodeStart, assembleStart, liftEnd }) {
  const comp = COMPONENTS[compId];
  const liftStart = Math.max(0, explodeStart - 45);
  const isDimmed = frame > liftStart + 20;

  return (
    <>
      <Lighting accentColor={comp.accentColor} />
      <MotherboardPlane dimmed={isDimmed} />
      <PCBGridLines visible={!isDimmed} />
      <ComponentBody comp={comp} frame={frame} fps={fps} liftStart={liftStart} liftEnd={liftEnd} />
      {comp.pieces.map((piece, idx) => (
        <SubPiece
          key={idx}
          piece={piece}
          idx={idx}
          frame={frame}
          fps={fps}
          explodeStart={explodeStart}
          assembleStart={assembleStart}
          accentColor={comp.accentColor}
        />
      ))}
    </>
  );
}

// ─── HTML LABEL OVERLAY ───────────────────────────────────────────────────────
// Labels positioned using the same spring values as the 3D pieces —
// projected from 3D coords to 2D screen space (perspective camera at z=8, fov=50)
function project3D(tx, ty, tz, canvasW = 1280, canvasH = 720, cameraZ = 8, fov = 50) {
  const fovRad = (fov * Math.PI) / 180;
  const scaleY = 1 / Math.tan(fovRad / 2);
  const scaleX = scaleY * (canvasH / canvasW);
  const perspZ = cameraZ - tz;
  const sx = (tx / perspZ) / scaleX * canvasW * 0.5 + canvasW / 2;
  const sy = -(ty / perspZ) / scaleY * canvasH * 0.5 + canvasH / 2;
  return { x: sx, y: sy };
}

function LabelOverlay({ compId, frame, fps, explodeStart, assembleStart }) {
  const comp = COMPONENTS[compId];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 30 }}>
      {comp.pieces.map((piece, idx) => {
        const stagger = idx * 7;
        const pSp = Math.min(1, spring({
          frame: Math.max(0, frame - explodeStart - stagger),
          fps, config: { damping: 9, stiffness: 38, mass: 2.4 },
        }));
        const aSp = Math.min(1, spring({
          frame: Math.max(0, frame - assembleStart + stagger / 2),
          fps, config: { damping: 12, stiffness: 62 },
        }));
        const fp = Math.max(0, Math.min(1, pSp - aSp));
        if (fp < 0.3) return null;

        const labelOp = interpolate(fp, [0.45, 0.7], [0, 1], { extrapolateRight: 'clamp' });
        const screenPos = project3D(piece.tx * fp, piece.ty * fp, piece.tz * fp);

        return (
          <div key={idx} style={{
            position: 'absolute',
            left: screenPos.x,
            top: screenPos.y + 42,
            transform: 'translateX(-50%)',
            opacity: labelOp,
            zIndex: 31,
          }}>
            <div style={{
              background: comp.accentColor,
              color: '#000',
              borderRadius: 6,
              padding: '3px 10px',
              fontSize: 10,
              fontWeight: 900,
              fontFamily: 'system-ui',
              whiteSpace: 'nowrap',
              boxShadow: `0 2px 12px ${comp.accentColor}99`,
            }}>
              {piece.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── PUBLIC API ───────────────────────────────────────────────────────────────
// Used in MotherboardScene3D to replace the SVG explosion for a single component.
// startFrame/endFrame are absolute frames within the composition.

export function Hardware3DExplode({ compId, startFrame, endFrame }) {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const local = frame - startFrame;
  const dur = endFrame - startFrame;
  if (local < 0 || local > dur) return null;

  const EXPLODE_START = 65;
  const ASSEMBLE_START = dur - 90;
  const LIFT_END = dur - 42;

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0, 8], fov: 50, near: 0.1, far: 100 }}
        frameLoop="demand"
      >
        <SceneContents
          compId={compId}
          frame={local}
          fps={fps}
          explodeStart={EXPLODE_START}
          assembleStart={ASSEMBLE_START}
          liftEnd={LIFT_END}
        />
      </ThreeCanvas>
      <LabelOverlay
        compId={compId}
        frame={local}
        fps={fps}
        explodeStart={EXPLODE_START}
        assembleStart={ASSEMBLE_START}
      />
    </div>
  );
}

// ─── DEMO: standalone composition to test all 4 components ───────────────────
// Register as "Hardware3DDemo" in Root.jsx to preview independently.
export const DEMO_DURATION = 620 * 4; // 4 components × ~20s each

export function Hardware3DDemo() {
  const frame = useCurrentFrame();
  const SEG = 620;
  const compIds = ['cpu', 'ram', 'gpu', 'ssd'];
  const idx = Math.min(3, Math.floor(frame / SEG));
  const comp = COMPONENTS[compIds[idx]];

  return (
    <div style={{ width: 1280, height: 720, background: '#05080f', position: 'relative', overflow: 'hidden' }}>
      <Hardware3DExplode
        compId={compIds[idx]}
        startFrame={idx * SEG}
        endFrame={(idx + 1) * SEG}
      />
      {/* Component title HUD */}
      <div style={{
        position: 'absolute', top: 28, left: '50%', transform: 'translateX(-50%)',
        textAlign: 'center', zIndex: 40,
        opacity: interpolate(frame - idx * SEG, [0, 30], [0, 1], { extrapolateRight: 'clamp' }),
      }}>
        <div style={{ color: comp.accentColor, fontSize: 22, fontWeight: 900, fontFamily: 'system-ui' }}>
          {comp.label}
        </div>
        <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 2, marginTop: 2 }}>
          {comp.subtitle}
        </div>
      </div>
      {/* Progress dots */}
      <div style={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 40 }}>
        {compIds.map((id, i) => (
          <div key={id} style={{
            width: i === idx ? 28 : 8, height: 8, borderRadius: 4,
            background: i === idx ? COMPONENTS[id].accentColor : 'rgba(255,255,255,0.15)',
          }} />
        ))}
      </div>
    </div>
  );
}
