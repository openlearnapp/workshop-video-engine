import { useCurrentFrame, interpolate, spring } from 'remotion';
import { colors } from '../../../design/tokens.js';

export function SceneTitle({ number, title, color = colors.blue, startFrame = 0 }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const slideY = interpolate(localFrame, [0, 20], [40, 0], { extrapolateRight: 'clamp' });
  const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      opacity,
      transform: `translateY(${slideY}px)`,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 8,
    }}>
      <div style={{
        width: 40, height: 40,
        borderRadius: '50%',
        background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, fontWeight: 900, color: colors.bg,
        flexShrink: 0,
      }}>
        {number}
      </div>
      <h2 style={{
        color,
        fontSize: 26,
        fontWeight: 800,
        margin: 0,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        letterSpacing: '-0.5px',
      }}>
        {title}
      </h2>
    </div>
  );
}

export function BigTitle({ text, subtitle, startFrame = 0 }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const scale = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 18, stiffness: 120, mass: 1.2 },
  });
  const opacity = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity, transform: `scale(${scale})`, textAlign: 'center' }}>
      <h1 style={{
        color: colors.text,
        fontSize: 64,
        fontWeight: 900,
        margin: 0,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        letterSpacing: '-2px',
        lineHeight: 1.1,
      }}>
        {text}
      </h1>
      {subtitle && (
        <p style={{
          color: colors.textMuted,
          fontSize: 22,
          fontWeight: 400,
          margin: '12px 0 0',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function ProgressBar({ current, total, color = colors.blue }) {
  const progress = (current / total) * 100;
  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0,
      height: 4,
      background: colors.bgPanel,
    }}>
      <div style={{
        height: '100%',
        width: `${progress}%`,
        background: color,
        transition: 'width 0.3s',
        boxShadow: `0 0 8px ${color}`,
      }} />
    </div>
  );
}
