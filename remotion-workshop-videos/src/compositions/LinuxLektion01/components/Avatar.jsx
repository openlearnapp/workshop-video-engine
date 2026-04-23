import { useCurrentFrame } from 'remotion';
import { colors, avatars } from '../../../design/tokens.js';

export function Avatar({ type = 'alex', speaking = true, size = 120 }) {
  const frame = useCurrentFrame();
  const config = avatars[type];

  // Mouth animation: opens/closes rhythmically when speaking
  const mouthOpen = speaking
    ? Math.abs(Math.sin(frame * 0.28)) * 0.6
    : 0;

  const eyeBlink = (frame % 90 < 4) ? 0.15 : 1;

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: config.bg,
      border: `3px solid ${config.color}`,
      boxShadow: `0 0 20px ${config.color}44`,
      overflow: 'hidden',
      position: 'relative',
      flexShrink: 0,
    }}>
      <svg viewBox="0 0 120 120" width={size} height={size}>
        {/* Face base */}
        <circle cx="60" cy="60" r="55" fill={config.bg} />

        {/* Head shape */}
        <ellipse cx="60" cy="58" rx="32" ry="36" fill="#c8a882" />

        {/* Hair */}
        {type === 'alex' && (
          <ellipse cx="60" cy="32" rx="32" ry="18" fill="#2a1a0a" />
        )}
        {type === 'mia' && (
          <>
            <ellipse cx="60" cy="30" rx="34" ry="20" fill="#8b4513" />
            <ellipse cx="32" cy="55" rx="10" ry="22" fill="#8b4513" />
            <ellipse cx="88" cy="55" rx="10" ry="22" fill="#8b4513" />
          </>
        )}
        {type === 'sam' && (
          <ellipse cx="60" cy="30" rx="32" ry="16" fill="#1a1a1a" />
        )}
        {type === 'lin' && (
          <>
            <ellipse cx="60" cy="28" rx="34" ry="18" fill="#4a0080" />
            <ellipse cx="60" cy="34" rx="28" ry="10" fill="#4a0080" />
          </>
        )}

        {/* Eyes */}
        <ellipse cx="46" cy="56" rx="6" ry={6 * eyeBlink} fill="white" />
        <ellipse cx="74" cy="56" rx="6" ry={6 * eyeBlink} fill="white" />
        <circle cx="47" cy="57" r="3.5" fill={config.color} />
        <circle cx="75" cy="57" r="3.5" fill={config.color} />
        <circle cx="48" cy="56" r="1.2" fill="black" />
        <circle cx="76" cy="56" r="1.2" fill="black" />

        {/* Eyebrows */}
        <path d="M40 49 Q46 46 52 49" stroke="#4a3020" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M68 49 Q74 46 80 49" stroke="#4a3020" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Nose */}
        <ellipse cx="60" cy="65" rx="3" ry="2.5" fill="#b09070" />

        {/* Mouth */}
        <ellipse
          cx="60"
          cy={74 + mouthOpen * 2}
          rx="10"
          ry={3 + mouthOpen * 8}
          fill={mouthOpen > 0.2 ? "#1a0a0a" : "#c06060"}
        />
        {mouthOpen > 0.1 && (
          <ellipse cx="60" cy={72 + mouthOpen * 2} rx="8" ry={mouthOpen * 5} fill="#ff9090" />
        )}
        {mouthOpen < 0.15 && (
          <path
            d={`M50 74 Q60 ${77 + mouthOpen * 3} 70 74`}
            stroke="#c06060"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Collar/shirt */}
        <ellipse cx="60" cy="110" rx="38" ry="20" fill={config.bg} />
        <polygon points="52,96 60,106 68,96" fill={config.color} opacity="0.7" />
      </svg>
    </div>
  );
}

export function AvatarCard({ type = 'alex', speaking = true, text = '', size = 100 }) {
  const config = avatars[type];
  const frame = useCurrentFrame();
  const dotPhase = Math.floor(frame / 10) % 3;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
    }}>
      <Avatar type={type} speaking={speaking} size={size} />
      <div style={{
        background: config.bg,
        border: `2px solid ${config.color}`,
        borderRadius: 12,
        padding: '4px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}>
        <span style={{ color: config.color, fontSize: 13, fontWeight: 700 }}>
          {config.label}
        </span>
        <span style={{ color: colors.textMuted, fontSize: 11 }}>
          {config.role}
        </span>
        {speaking && (
          <span style={{ display: 'flex', gap: 3, marginLeft: 4 }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: dotPhase === i ? config.color : colors.textFaint,
                transition: 'background 0.1s',
              }} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
