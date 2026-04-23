import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';
import { PhotoBackground } from '../components/PhotoBackground.jsx';
import { SpeakerAvatar, VoiceBars } from '../components/SpeakerAvatar.jsx';

const TREE = [
  { path: '/', depth: 0, desc: 'Root — alles beginnt hier', color: '#f59e0b' },
  { path: '/home', depth: 1, desc: 'Deine persönlichen Dateien', color: '#60a5fa' },
  { path: '/home/alex', depth: 2, desc: 'Dein Home-Ordner', color: '#60a5fa' },
  { path: '/etc', depth: 1, desc: 'Systemkonfiguration', color: '#a78bfa' },
  { path: '/bin', depth: 1, desc: 'Basis-Programme (ls, cp, mv…)', color: '#22c55e' },
  { path: '/var', depth: 1, desc: 'Logs & variable Daten', color: '#f87171' },
  { path: '/dev', depth: 1, desc: 'Geräte als Dateien', color: '#fb923c' },
];

function TreeLine({ item, delay, frame, active }) {
  const s = spring({ frame: frame - delay, fps: 30, config: { damping: 14, stiffness: 100 } });
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const x = interpolate(s, [0, 1], [-20, 0]);

  return (
    <div style={{
      opacity, transform: `translateX(${x}px)`,
      display: 'flex', alignItems: 'center', gap: 0,
      padding: '6px 0',
      borderLeft: active ? `2px solid ${item.color}` : '2px solid transparent',
      paddingLeft: 12,
      marginLeft: item.depth * 28,
    }}>
      {item.depth > 0 && (
        <span style={{ color: 'rgba(255,255,255,0.25)', fontFamily: 'monospace', marginRight: 8, fontSize: 14 }}>
          {'└─ '}
        </span>
      )}
      <span style={{
        color: active ? item.color : 'rgba(255,255,255,0.8)',
        fontFamily: 'monospace', fontSize: 16, fontWeight: active ? 700 : 400,
      }}>
        {item.path.split('/').pop() || '/'}
      </span>
      {active && (
        <span style={{
          marginLeft: 16, color: 'rgba(255,255,255,0.6)',
          fontFamily: 'system-ui, sans-serif', fontSize: 13,
        }}>
          — {item.desc}
        </span>
      )}
    </div>
  );
}

export function DateisystemSceneV2() {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
  const activeIndex = Math.min(Math.floor(frame / 70), TREE.length - 1);

  return (
    <AbsoluteFill>
      <PhotoBackground src="lifestyle_code_screen.jpg" tint="rgba(0,8,18,0.75)" />

      {/* Terminal-style grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,255,80,0.02) 0px, rgba(0,255,80,0.02) 1px, transparent 1px, transparent 20px)',
        pointerEvents: 'none',
      }} />

      {/* Title */}
      <div style={{
        position: 'absolute', top: 65, left: 60,
        opacity: titleOpacity,
      }}>
        <div style={{ color: '#22c55e', fontSize: 13, fontWeight: 600, fontFamily: 'system-ui, sans-serif', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 8 }}>
          Linux Grundlagen · 01
        </div>
        <h2 style={{
          margin: 0, color: 'white', fontSize: 52, fontWeight: 900,
          fontFamily: 'system-ui, sans-serif', letterSpacing: '-2px',
          textShadow: '0 4px 30px rgba(0,0,0,0.8)',
        }}>
          Das<br /><span style={{ color: '#22c55e' }}>Dateisystem</span>
        </h2>
      </div>

      {/* File tree */}
      <div style={{
        position: 'absolute', top: 230, left: 60, right: 220,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(34,197,94,0.2)',
        borderRadius: 16, padding: '20px 24px',
      }}>
        {/* Terminal title bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
          {['#ef4444', '#f59e0b', '#22c55e'].map((c, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
          ))}
          <span style={{ marginLeft: 8, color: 'rgba(255,255,255,0.4)', fontSize: 12, fontFamily: 'monospace' }}>
            alex@linux: ~
          </span>
        </div>
        {/* Prompt */}
        <div style={{ color: '#22c55e', fontFamily: 'monospace', fontSize: 14, marginBottom: 12 }}>
          $ tree /
        </div>
        {TREE.map((item, i) => (
          <TreeLine key={i} item={item} delay={20 + i * 18} frame={frame} active={i === activeIndex} />
        ))}
      </div>

      {/* Speaker */}
      <div style={{
        position: 'absolute', bottom: 55, right: 50,
        opacity: avatarOpacity,
        background: 'rgba(0,0,0,0.45)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 20, padding: '16px 20px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      }}>
        <SpeakerAvatar speaking name="Alex" size={90} />
        <VoiceBars active />
        <p style={{
          margin: 0, color: 'rgba(255,255,255,0.65)',
          fontSize: 11, fontFamily: 'system-ui, sans-serif',
          textAlign: 'center', maxWidth: 120,
        }}>
          "Unter Linux ist alles eine Datei."
        </p>
      </div>

      <Audio src={staticFile('audio/05-lin-dateisystem-intro.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
