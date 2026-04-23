import { AbsoluteFill, useCurrentFrame, interpolate, spring, Sequence, Audio, staticFile, Img } from 'remotion';
import { PhotoBackground } from '../components/PhotoBackground.jsx';
import { SpeakerAvatar, VoiceBars } from '../components/SpeakerAvatar.jsx';

function HardwareCard({ photo, label, desc, delay, frame }) {
  const opacity = interpolate(frame, [delay, delay + 25], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const y = interpolate(frame, [delay, delay + 25], [30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <div style={{
      opacity, transform: `translateY(${y}px)`,
      background: 'rgba(255,255,255,0.07)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: 16, overflow: 'hidden',
      width: 200, flexShrink: 0,
    }}>
      <Img
        src={staticFile(`images/${photo}`)}
        style={{ width: '100%', height: 110, objectFit: 'cover' }}
      />
      <div style={{ padding: '10px 14px' }}>
        <div style={{ color: 'white', fontWeight: 700, fontSize: 15, fontFamily: 'system-ui, sans-serif' }}>{label}</div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, fontFamily: 'system-ui, sans-serif', marginTop: 4, lineHeight: 1.4 }}>{desc}</div>
      </div>
    </div>
  );
}

export function BetriebssystemSceneV2() {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 25], [40, 0], { extrapolateRight: 'clamp' });
  const textOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });

  const hardware = [
    { photo: 'cpu.jpg', label: 'CPU', desc: 'Prozessor — führt alle Berechnungen durch', delay: 60 },
    { photo: 'ram.jpg', label: 'RAM', desc: 'Arbeitsspeicher — hält aktive Daten bereit', delay: 80 },
    { photo: 'gpu.jpg', label: 'GPU', desc: 'Grafikkarte — berechnet Bilder & KI', delay: 100 },
    { photo: 'ssd.jpg', label: 'SSD', desc: 'Speicher — alles bleibt gespeichert', delay: 120 },
  ];

  return (
    <AbsoluteFill>
      <PhotoBackground src="motherboard.jpg" tint="rgba(5,10,25,0.70)" brightness={0.9} />

      {/* Title */}
      <div style={{
        position: 'absolute', top: 65, left: 60,
        opacity: titleOpacity, transform: `translateY(${titleY}px)`,
      }}>
        <div style={{
          color: '#60a5fa', fontSize: 13, fontWeight: 600,
          fontFamily: 'system-ui, sans-serif', letterSpacing: '3px',
          textTransform: 'uppercase', marginBottom: 8,
        }}>
          Linux Grundlagen · 01
        </div>
        <h2 style={{
          margin: 0, color: 'white', fontSize: 52, fontWeight: 900,
          fontFamily: 'system-ui, sans-serif', letterSpacing: '-2px',
          textShadow: '0 4px 30px rgba(0,0,0,0.8)',
        }}>
          Was ist ein<br /><span style={{ color: '#60a5fa' }}>Betriebssystem</span>?
        </h2>
      </div>

      {/* Explanation text */}
      <div style={{
        position: 'absolute', top: 260, left: 60, right: 440,
        opacity: textOpacity,
      }}>
        <p style={{
          margin: 0, color: 'rgba(255,255,255,0.85)',
          fontSize: 19, lineHeight: 1.7,
          fontFamily: 'system-ui, sans-serif',
          textShadow: '0 2px 8px rgba(0,0,0,0.5)',
        }}>
          Das Betriebssystem ist die Software, die direkt auf der Hardware läuft
          und alles andere ermöglicht. Linux ist ein solches Betriebssystem —
          offen, kostenlos und überall.
        </p>

        {/* Hardware cards */}
        <div style={{ display: 'flex', gap: 16, marginTop: 30, flexWrap: 'nowrap' }}>
          {hardware.map((hw, i) => (
            <HardwareCard key={i} frame={frame} {...hw} />
          ))}
        </div>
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
          "Linux verwaltet alle diese Bauteile."
        </p>
      </div>

      <Audio src={staticFile('audio/01-betriebssystem-definition.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
