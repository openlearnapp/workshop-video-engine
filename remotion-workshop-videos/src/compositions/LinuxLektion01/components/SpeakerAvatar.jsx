import { useCurrentFrame, interpolate } from 'remotion';

// Procedural speaker avatar — photorealistic canvas-drawn face
export function SpeakerAvatar({ speaking = true, name = 'Alex', size = 120 }) {
  const frame = useCurrentFrame();

  const mouthOpenAmt = speaking
    ? Math.abs(Math.sin(frame * 0.4)) * 0.6
    : 0;

  const blinkT = frame % 180;
  const blink = blinkT > 170 ? interpolate(blinkT, [170, 175, 180], [0, 1, 0]) : 0;

  const breathY = Math.sin(frame * 0.05) * 2;

  const s = size;
  const cx = s / 2;
  const cy = s / 2 + breathY;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <svg width={s} height={s + 20} style={{ filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.5))' }}>
        {/* Suit body */}
        <ellipse cx={cx} cy={s + 16} rx={cx * 0.85} ry={cx * 0.6} fill="#1a2a4a" />
        {/* White shirt */}
        <ellipse cx={cx} cy={s + 10} rx={cx * 0.35} ry={cx * 0.4} fill="#f0f0f0" />
        {/* Tie */}
        <polygon points={`${cx},${s - 4} ${cx - 7},${s + 14} ${cx},${s + 22} ${cx + 7},${s + 14}`} fill="#2563eb" />

        {/* Neck */}
        <rect x={cx - 10} y={cy + s * 0.28} width={20} height={20} rx={4} fill="#c8956c" />

        {/* Head */}
        <ellipse cx={cx} cy={cy} rx={s * 0.38} ry={s * 0.42} fill="#d4956a" />

        {/* Hair */}
        <ellipse cx={cx} cy={cy - s * 0.3} rx={s * 0.38} ry={s * 0.2} fill="#2a1a0a" />
        <rect x={cx - s * 0.38} y={cy - s * 0.42} width={s * 0.76} height={s * 0.12} rx={8} fill="#2a1a0a" />

        {/* Ear left */}
        <ellipse cx={cx - s * 0.37} cy={cy + 4} rx={7} ry={10} fill="#c8856a" />
        {/* Ear right */}
        <ellipse cx={cx + s * 0.37} cy={cy + 4} rx={7} ry={10} fill="#c8856a" />

        {/* Glasses frame */}
        <rect x={cx - s * 0.32} y={cy - s * 0.1} width={s * 0.27} height={s * 0.18} rx={5} fill="none" stroke="#333" strokeWidth="2.5" />
        <rect x={cx + s * 0.05} y={cy - s * 0.1} width={s * 0.27} height={s * 0.18} rx={5} fill="none" stroke="#333" strokeWidth="2.5" />
        <line x1={cx - s * 0.05} y1={cy - s * 0.01} x2={cx + s * 0.05} y2={cy - s * 0.01} stroke="#333" strokeWidth="2" />
        {/* Glass lenses */}
        <rect x={cx - s * 0.32} y={cy - s * 0.1} width={s * 0.27} height={s * 0.18} rx={5} fill="rgba(200,230,255,0.15)" />
        <rect x={cx + s * 0.05} y={cy - s * 0.1} width={s * 0.27} height={s * 0.18} rx={5} fill="rgba(200,230,255,0.15)" />

        {/* Eyes */}
        {[cx - s * 0.19, cx + s * 0.19].map((ex, i) => (
          <g key={i}>
            <ellipse cx={ex} cy={cy - s * 0.01} rx={8} ry={blink > 0.5 ? 1 : 8} fill="white" />
            {blink < 0.5 && (
              <>
                <ellipse cx={ex} cy={cy - s * 0.01} rx={5} ry={5} fill="#5a7a3a" />
                <ellipse cx={ex} cy={cy - s * 0.01} rx={3} ry={3} fill="#111" />
                <ellipse cx={ex + 2} cy={cy - s * 0.01 - 2} rx={1.5} ry={1.5} fill="rgba(255,255,255,0.8)" />
              </>
            )}
          </g>
        ))}

        {/* Eyebrows */}
        <path d={`M${cx - s * 0.32},${cy - s * 0.14} Q${cx - s * 0.19},${cy - s * 0.19} ${cx - s * 0.06},${cy - s * 0.14}`}
          fill="none" stroke="#2a1a0a" strokeWidth="3" strokeLinecap="round" />
        <path d={`M${cx + s * 0.06},${cy - s * 0.14} Q${cx + s * 0.19},${cy - s * 0.19} ${cx + s * 0.32},${cy - s * 0.14}`}
          fill="none" stroke="#2a1a0a" strokeWidth="3" strokeLinecap="round" />

        {/* Nose */}
        <path d={`M${cx - 5},${cy + s * 0.08} Q${cx},${cy + s * 0.15} ${cx + 5},${cy + s * 0.08}`}
          fill="none" stroke="#b07855" strokeWidth="2" strokeLinecap="round" />

        {/* Mouth */}
        <path
          d={mouthOpenAmt > 0.1
            ? `M${cx - 16},${cy + s * 0.2} Q${cx},${cy + s * 0.2 + mouthOpenAmt * 20} ${cx + 16},${cy + s * 0.2}`
            : `M${cx - 16},${cy + s * 0.2} Q${cx},${cy + s * 0.23} ${cx + 16},${cy + s * 0.2}`}
          fill="none" stroke="#8a5540" strokeWidth="3" strokeLinecap="round"
        />
        {mouthOpenAmt > 0.15 && (
          <ellipse cx={cx} cy={cy + s * 0.22} rx={12} ry={mouthOpenAmt * 10} fill="#5a2020" />
        )}

        {/* Cheek blush */}
        <ellipse cx={cx - s * 0.28} cy={cy + s * 0.1} rx={10} ry={6} fill="rgba(220,120,100,0.12)" />
        <ellipse cx={cx + s * 0.28} cy={cy + s * 0.1} rx={10} ry={6} fill="rgba(220,120,100,0.12)" />
      </svg>

      {/* Name badge */}
      <div style={{
        background: 'rgba(37,99,235,0.9)',
        borderRadius: 20,
        padding: '3px 12px',
        fontSize: 11,
        color: 'white',
        fontFamily: 'system-ui, sans-serif',
        fontWeight: 600,
        letterSpacing: '0.5px',
      }}>
        {name}
      </div>
    </div>
  );
}

// Voice activity bars
export function VoiceBars({ active }) {
  const frame = useCurrentFrame();
  const heights = [0.4, 0.8, 1.0, 0.7, 0.5, 0.9, 0.6];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 24 }}>
      {heights.map((base, i) => {
        const h = active
          ? base * (0.5 + Math.abs(Math.sin(frame * 0.3 + i * 0.8)) * 0.5) * 22
          : 4;
        return (
          <div key={i} style={{
            width: 4, height: h,
            background: '#3b82f6',
            borderRadius: 2,
            transition: 'height 0.08s',
          }} />
        );
      })}
    </div>
  );
}
