import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from 'remotion';

// Reusable background with real photo + cinematic overlay
export function PhotoBackground({ src, tint = 'rgba(0,0,0,0.55)', kenBurns = true, brightness = 1 }) {
  const frame = useCurrentFrame();

  const scale = kenBurns
    ? interpolate(frame, [0, 600], [1.05, 1.0], { extrapolateRight: 'clamp' })
    : 1;

  const translateX = kenBurns
    ? interpolate(frame, [0, 600], [0, -1.5], { extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Real photo */}
      <Img
        src={staticFile(`images/${src}`)}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${translateX}%)`,
          filter: `brightness(${brightness})`,
        }}
      />
      {/* Cinematic dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: tint }} />
      {/* Letterbox bars */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 40, background: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, background: '#000' }} />
      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)',
      }} />
    </AbsoluteFill>
  );
}
