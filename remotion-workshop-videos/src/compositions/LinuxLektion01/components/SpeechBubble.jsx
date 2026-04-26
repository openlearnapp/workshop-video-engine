import { useCurrentFrame, interpolate, spring } from 'remotion';
import { colors } from '../../../design/tokens.js';

export function SpeechBubble({ text, color = colors.blue, startFrame = 0, maxWidth = 600 }) {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const scale = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });

  const opacity = interpolate(localFrame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      opacity,
      transform: `scale(${scale})`,
      transformOrigin: 'bottom left',
      background: colors.bgCard,
      border: `2px solid ${color}`,
      borderRadius: 16,
      padding: '16px 20px',
      maxWidth,
      position: 'relative',
      boxShadow: `0 4px 24px ${color}22`,
    }}>
      <p style={{
        color: colors.text,
        fontSize: 18,
        lineHeight: 1.6,
        margin: 0,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}>
        {text}
      </p>
      {/* Speech tail */}
      <div style={{
        position: 'absolute',
        bottom: -14,
        left: 28,
        width: 0,
        height: 0,
        borderLeft: '10px solid transparent',
        borderRight: '10px solid transparent',
        borderTop: `14px solid ${color}`,
      }} />
    </div>
  );
}

export function TypewriterText({ text, startFrame = 0, color = colors.text, fontSize = 20, bold = false }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);
  const charsPerFrame = 1.5;
  const visibleChars = Math.floor(localFrame * charsPerFrame);
  const visible = text.slice(0, visibleChars);

  return (
    <span style={{
      color,
      fontSize,
      fontWeight: bold ? 700 : 400,
      fontFamily: 'system-ui, -apple-system, sans-serif',
      lineHeight: 1.6,
    }}>
      {visible}
      {visibleChars < text.length && (
        <span style={{
          display: 'inline-block',
          width: 2,
          height: fontSize,
          background: color,
          marginLeft: 2,
          opacity: Math.round(frame / 8) % 2,
          verticalAlign: 'text-bottom',
        }} />
      )}
    </span>
  );
}
