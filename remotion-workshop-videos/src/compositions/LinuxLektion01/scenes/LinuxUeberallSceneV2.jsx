import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';
import { PhotoBackground } from '../components/PhotoBackground.jsx';
import { SpeakerAvatar, VoiceBars } from '../components/SpeakerAvatar.jsx';

function DeviceCard({ icon, label, desc, delay, frame }) {
  const s = spring({ frame: frame - delay, fps: 30, config: { damping: 14, stiffness: 100 } });
  const opacity = interpolate(s, [0, 1], [0, 1]);
  const scale = interpolate(s, [0, 1], [0.7, 1]);

  return (
    <div style={{
      opacity, transform: `scale(${scale})`,
      background: 'rgba(255,255,255,0.08)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: 20, padding: '20px 18px',
      textAlign: 'center', minWidth: 150,
    }}>
      <div style={{ fontSize: 42 }}>{icon}</div>
      <div style={{
        color: 'white', fontWeight: 700, fontSize: 16,
        fontFamily: 'system-ui, sans-serif', marginTop: 10,
      }}>{label}</div>
      <div style={{
        color: 'rgba(255,255,255,0.55)', fontSize: 12,
        fontFamily: 'system-ui, sans-serif', marginTop: 5, lineHeight: 1.4,
      }}>{desc}</div>
    </div>
  );
}

export function LinuxUeberallSceneV2() {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOpacity = interpolate(frame, [40, 65], [0, 1], { extrapolateRight: 'clamp' });

  const devices = [
    { icon: '📱', label: 'Smartphones', desc: 'Android läuft auf Linux', delay: 30 },
    { icon: '🖥️', label: 'Server', desc: '96 % aller Server weltweit', delay: 50 },
    { icon: '🚗', label: 'Autos', desc: 'Tesla, BMW, Mercedes', delay: 70 },
    { icon: '☁️', label: 'Cloud', desc: 'AWS, Google, Azure', delay: 90 },
    { icon: '🤖', label: 'Roboter & KI', desc: 'GPUs & Supercomputer', delay: 110 },
    { icon: '💡', label: 'Smart Home', desc: 'Alle IoT-Geräte', delay: 130 },
  ];

  // Stat counter
  const pct = interpolate(frame, [80, 180], [0, 96], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <PhotoBackground src="lifestyle_server.jpg" tint="rgba(0,5,20,0.68)" />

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
          Linux ist<br /><span style={{ color: '#22c55e' }}>überall</span>
        </h2>
      </div>

      {/* Big stat */}
      <div style={{
        position: 'absolute', top: 240, left: 60,
        opacity: interpolate(frame, [70, 90], [0, 1], { extrapolateRight: 'clamp' }),
      }}>
        <div style={{
          fontSize: 90, fontWeight: 900, color: '#22c55e',
          fontFamily: 'system-ui, sans-serif', lineHeight: 1,
          textShadow: '0 0 40px rgba(34,197,94,0.4)',
        }}>
          {Math.round(pct)}%
        </div>
        <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, fontFamily: 'system-ui, sans-serif', marginTop: 4 }}>
          aller Server weltweit laufen auf Linux
        </div>
      </div>

      {/* Device grid */}
      <div style={{
        position: 'absolute', bottom: 55, left: 60, right: 220,
        display: 'flex', gap: 14, flexWrap: 'wrap',
      }}>
        {devices.map((d, i) => (
          <DeviceCard key={i} frame={frame} {...d} />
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
          "Linux läuft auf fast allem."
        </p>
      </div>

      <Audio src={staticFile('audio/02-mia-linux-ueberall.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
