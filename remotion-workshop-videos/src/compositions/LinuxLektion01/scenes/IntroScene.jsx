import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile } from 'remotion';
import { colors } from '../../../design/tokens.js';

function Star({ x, y, size, delay }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    (frame + delay) % 120,
    [0, 60, 120],
    [0.2, 1, 0.2],
    { extrapolateRight: 'clamp' }
  );
  return (
    <circle cx={x} cy={y} r={size} fill="white" opacity={opacity} />
  );
}

export function IntroScene() {
  const frame = useCurrentFrame();

  const titleScale = spring({ frame, fps: 30, config: { damping: 14, stiffness: 100, mass: 1.5 } });
  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });
  const lessonBadgeOpacity = interpolate(frame, [50, 70], [0, 1], { extrapolateRight: 'clamp' });
  const lessonBadgeY = interpolate(frame, [50, 70], [20, 0], { extrapolateRight: 'clamp' });

  const stars = Array.from({ length: 80 }, (_, i) => ({
    x: (i * 137.5 + 50) % 1280,
    y: (i * 73.1 + 20) % 720,
    size: (i % 3) * 0.5 + 0.5,
    delay: i * 7,
  }));

  // Tux penguin subtle glow
  const glowPulse = Math.sin(frame * 0.06) * 0.3 + 0.7;

  return (
    <AbsoluteFill style={{ background: colors.bg, overflow: 'hidden' }}>
      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} />
      {/* Starfield */}
      <svg style={{ position: 'absolute', inset: 0 }} width="1280" height="720">
        {stars.map((s, i) => <Star key={i} {...s} />)}
      </svg>

      {/* Background grid */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.06 }} width="1280" height="720">
        {Array.from({ length: 20 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="1280" y2={i * 40} stroke={colors.blue} strokeWidth="1" />
        ))}
        {Array.from({ length: 33 }, (_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="720" stroke={colors.blue} strokeWidth="1" />
        ))}
      </svg>

      {/* Radial glow center */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600,
        background: `radial-gradient(circle, ${colors.blueGlow}22 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Lesson badge */}
      <div style={{
        position: 'absolute',
        top: 60, left: '50%',
        transform: `translateX(-50%) translateY(${lessonBadgeY}px)`,
        opacity: lessonBadgeOpacity,
        display: 'flex', alignItems: 'center', gap: 10,
        background: colors.bgCard,
        border: `1px solid ${colors.border}`,
        borderRadius: 30, padding: '6px 18px',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: colors.green }} />
        <span style={{ color: colors.textMuted, fontSize: 14, fontFamily: 'system-ui, sans-serif' }}>
          Linux Grundlagen · Lektion 01
        </span>
      </div>

      {/* Main content */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 20,
      }}>
        {/* Tux logo area */}
        <div style={{
          transform: `scale(${titleScale * 0.4 + 0.6})`,
          marginBottom: 8,
        }}>
          <svg viewBox="0 0 120 140" width="100" height="116">
            {/* Tux penguin simplified */}
            <ellipse cx="60" cy="75" rx="38" ry="48" fill="#1a1a2e" />
            <ellipse cx="60" cy="85" rx="26" ry="35" fill="white" opacity="0.9" />
            <circle cx="60" cy="38" r="26" fill="#1a1a2e" />
            <circle cx="51" cy="34" r="7" fill="white" />
            <circle cx="69" cy="34" r="7" fill="white" />
            <circle cx="51" cy="35" r="4" fill="#1a1a2e" />
            <circle cx="69" cy="35" r="4" fill="#1a1a2e" />
            <circle cx="52" cy="34" r="1.5" fill="white" />
            <circle cx="70" cy="34" r="1.5" fill="white" />
            <ellipse cx="60" cy="46" rx="8" ry="6" fill={colors.orange} />
            <ellipse cx="44" cy="100" rx="8" ry="5" fill={colors.orange} />
            <ellipse cx="76" cy="100" rx="8" ry="5" fill={colors.orange} />
            {/* Linux brand color glow */}
            <circle cx="60" cy="38" r="28" fill="none" stroke={colors.blue} strokeWidth="1.5" opacity={glowPulse * 0.5} />
          </svg>
        </div>

        {/* Title */}
        <div style={{ transform: `scale(${titleScale})`, textAlign: 'center' }}>
          <h1 style={{
            color: colors.text,
            fontSize: 72,
            fontWeight: 900,
            margin: 0,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '-3px',
            lineHeight: 1,
          }}>
            Was ist <span style={{ color: colors.blue }}>Linux</span>?
          </h1>
        </div>

        {/* Subtitle */}
        <p style={{
          opacity: subtitleOpacity,
          color: colors.textMuted,
          fontSize: 20,
          fontFamily: 'system-ui, sans-serif',
          margin: 0,
          textAlign: 'center',
          maxWidth: 500,
          lineHeight: 1.5,
        }}>
          Alles von Grund auf erklärt — so einfach wie möglich
        </p>

        {/* Topic badges */}
        <div style={{
          opacity: subtitleOpacity,
          display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {['Betriebssystem', 'Open Source', 'Terminal', 'Überall dabei'].map((tag, i) => (
            <span key={i} style={{
              background: colors.bgPanel,
              border: `1px solid ${colors.border}`,
              borderRadius: 20, padding: '5px 14px',
              color: colors.textMuted, fontSize: 13,
              fontFamily: 'system-ui, sans-serif',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: 3,
        background: `linear-gradient(90deg, transparent, ${colors.blue}, ${colors.green}, ${colors.purple}, transparent)`,
        opacity: subtitleOpacity,
      }} />
    </AbsoluteFill>
  );
}
