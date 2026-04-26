// Option 2: Cinematic 3D — @remotion/three mit explodierender Hardware
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function CPUScene({ frame }) {
  const fps = 30;
  const t = frame / fps;

  // Explosion progress
  const explode = interpolate(frame, [60, 120], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const reassemble = interpolate(frame, [240, 300], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const spread = explode - reassemble;

  // Camera orbit
  const camX = Math.sin(t * 0.4) * 5;
  const camY = 2 + Math.sin(t * 0.25) * 1.5;
  const camZ = 6 + Math.sin(t * 0.3) * 1;

  // Parts: die, heatspreader, PCB, LGA pins
  const parts = [
    { color: '#1e3a5f', size: [2.8, 0.15, 2.8], y: spread * 1.2, label: 'CPU Die' },
    { color: '#a0a0a0', size: [3.2, 0.12, 3.2], y: spread * -0.4, label: 'IHS' },
    { color: '#1a5c1a', size: [3.8, 0.18, 3.8], y: spread * -1.4, label: 'PCB' },
    { color: '#c8a840', size: [3.6, 0.06, 3.6], y: spread * -2.2, label: 'LGA Pins' },
  ];

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.6} castShadow />
      <pointLight position={[-4, 3, -4]} intensity={0.8} color="#4080ff" />
      <pointLight position={[4, -2, 4]} intensity={0.6} color="#ff8040" />

      <perspectiveCamera makeDefault position={[camX, camY, camZ]} fov={45} />

      {parts.map((p, i) => (
        <mesh key={i} position={[0, p.y, 0]} castShadow receiveShadow>
          <boxGeometry args={p.size} />
          <meshPhysicalMaterial
            color={p.color}
            metalness={0.85}
            roughness={0.2}
            envMapIntensity={1.2}
          />
        </mesh>
      ))}

      {/* Core grid on die */}
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 4 }, (_, col) => (
          <mesh key={`c${row}${col}`} position={[
            (col - 1.5) * 0.55,
            parts[0].y + 0.09,
            (row - 1.5) * 0.55,
          ]}>
            <boxGeometry args={[0.45, 0.04, 0.45]} />
            <meshPhysicalMaterial color="#2a6aad" metalness={0.7} roughness={0.3} />
          </mesh>
        ))
      )}
    </>
  );
}

export function Option2Cinematic3D() {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(spring({ frame, fps: 30, config: { damping: 14, stiffness: 100 } }), [0, 1], [40, 0]);
  const infoOp = interpolate(frame, [70, 100], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#050a18' }}>
      {/* 3D Canvas */}
      <ThreeCanvas
        style={{ position: 'absolute', inset: 0 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
      >
        <CPUScene frame={frame} />
      </ThreeCanvas>

      {/* Film grain */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none' }} width="1280" height="720">
        <filter id="grain2">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed={frame} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1280" height="720" filter="url(#grain2)" />
      </svg>

      {/* Letterbox */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 36, background: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 36, background: '#000' }} />

      {/* Option label */}
      <div style={{ position: 'absolute', top: 44, left: 50, background: 'rgba(251,146,60,0.9)', borderRadius: 20, padding: '4px 14px', fontSize: 11, color: 'white', fontFamily: 'system-ui, sans-serif', fontWeight: 700, letterSpacing: '1px' }}>
        OPTION 2 — Cinematic 3D
      </div>

      {/* Title */}
      <div style={{ position: 'absolute', bottom: 120, left: 60, opacity: titleOp, transform: `translateY(${titleY}px)` }}>
        <div style={{ color: '#fb923c', fontSize: 12, fontWeight: 700, fontFamily: 'system-ui, sans-serif', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 8 }}>
          Linux Grundlagen · Lektion 01
        </div>
        <h1 style={{ margin: 0, color: 'white', fontSize: 60, fontWeight: 900, fontFamily: 'system-ui, sans-serif', letterSpacing: '-2px', textShadow: '0 4px 30px rgba(0,0,0,0.9)' }}>
          CPU — das Herz<br />des Computers
        </h1>
      </div>

      {/* Info panel */}
      <div style={{ position: 'absolute', top: 80, right: 55, opacity: infoOp, background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 16, padding: '16px 20px', minWidth: 200 }}>
        {[
          { label: 'Kerne', value: '24 (P+E)', color: '#fb923c' },
          { label: 'Takt', value: '5.8 GHz', color: '#60a5fa' },
          { label: 'Cache', value: '36 MB L3', color: '#22c55e' },
          { label: 'TDP', value: '125 Watt', color: '#f472b6' },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 24, marginBottom: i < 3 ? 10 : 0 }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontFamily: 'system-ui, sans-serif' }}>{s.label}</span>
            <span style={{ color: s.color, fontWeight: 700, fontSize: 13, fontFamily: 'monospace' }}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div style={{ position: 'absolute', bottom: 36, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.08)' }}>
        <div style={{ height: '100%', width: `${(frame / 450) * 100}%`, background: 'linear-gradient(90deg,#fb923c,#ef4444)' }} />
      </div>

      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
