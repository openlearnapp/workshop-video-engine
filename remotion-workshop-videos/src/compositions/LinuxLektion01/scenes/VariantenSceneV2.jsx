import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';
import { PhotoBackground } from '../components/PhotoBackground.jsx';
import { SpeakerAvatar, VoiceBars } from '../components/SpeakerAvatar.jsx';

const DISTROS = [
  { name: 'Ubuntu', color: '#e95420', desc: 'Anfängerfreundlich, großes Community', logo: '🟠' },
  { name: 'Fedora', color: '#294172', desc: 'Modern, von Red Hat entwickelt', logo: '🔵' },
  { name: 'Debian', color: '#a80030', desc: 'Stabil, Basis für Ubuntu', logo: '🔴' },
  { name: 'Arch Linux', color: '#1793d1', desc: 'Für Profis, maximale Kontrolle', logo: '🔷' },
  { name: 'Mint', color: '#87cf3e', desc: 'Wie Windows — leichter Einstieg', logo: '🟢' },
  { name: 'Kali', color: '#367bf0', desc: 'Security & Hacking', logo: '💀' },
];

function DistroCard({ distro, delay, frame, active }) {
  const s = spring({ frame: frame - delay, fps: 30, config: { damping: 14, stiffness: 90 } });
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const y = interpolate(s, [0, 1], [40, 0]);

  return (
    <div style={{
      opacity, transform: `translateY(${y}px)`,
      background: active ? `${distro.color}22` : 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(12px)',
      border: `1.5px solid ${active ? distro.color : 'rgba(255,255,255,0.12)'}`,
      borderRadius: 16, padding: '14px 18px',
      display: 'flex', alignItems: 'center', gap: 14,
      transition: 'all 0.3s',
    }}>
      <span style={{ fontSize: 28 }}>{distro.logo}</span>
      <div>
        <div style={{
          color: active ? distro.color : 'white',
          fontWeight: 700, fontSize: 16,
          fontFamily: 'system-ui, sans-serif',
        }}>{distro.name}</div>
        <div style={{
          color: 'rgba(255,255,255,0.55)', fontSize: 12,
          fontFamily: 'system-ui, sans-serif', marginTop: 2,
        }}>{distro.desc}</div>
      </div>
    </div>
  );
}

export function VariantenSceneV2() {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
  const activeIndex = Math.floor(frame / 80) % DISTROS.length;

  return (
    <AbsoluteFill>
      <PhotoBackground src="lifestyle_team.jpg" tint="rgba(5,5,20,0.72)" />

      {/* Title */}
      <div style={{
        position: 'absolute', top: 65, left: 60,
        opacity: titleOpacity,
      }}>
        <div style={{ color: '#a78bfa', fontSize: 13, fontWeight: 600, fontFamily: 'system-ui, sans-serif', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 8 }}>
          Linux Grundlagen · 01
        </div>
        <h2 style={{
          margin: 0, color: 'white', fontSize: 52, fontWeight: 900,
          fontFamily: 'system-ui, sans-serif', letterSpacing: '-2px',
          textShadow: '0 4px 30px rgba(0,0,0,0.8)',
        }}>
          Linux<br /><span style={{ color: '#a78bfa' }}>Varianten</span>
        </h2>
        <p style={{
          marginTop: 12, color: 'rgba(255,255,255,0.65)',
          fontSize: 17, fontFamily: 'system-ui, sans-serif',
          opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          Es gibt über 600 Distributionen — hier die wichtigsten:
        </p>
      </div>

      {/* Distro list */}
      <div style={{
        position: 'absolute', top: 240, left: 60, right: 220,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
      }}>
        {DISTROS.map((d, i) => (
          <DistroCard key={i} distro={d} delay={30 + i * 15} frame={frame} active={i === activeIndex} />
        ))}
      </div>

      {/* Speaker */}
      <div style={{
        position: 'absolute', top: 200, right: 50,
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
          "Für Anfänger empfehle ich Ubuntu."
        </p>
      </div>

      <Audio src={staticFile('audio/04-sam-varianten-intro.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
