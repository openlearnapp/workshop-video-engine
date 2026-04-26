import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';
import { PhotoBackground } from '../components/PhotoBackground.jsx';
import { SpeakerAvatar, VoiceBars } from '../components/SpeakerAvatar.jsx';

const COMMANDS = [
  { cmd: 'ls -la', out: 'drwxr-xr-x  home  etc  bin  var', desc: 'Dateien auflisten' },
  { cmd: 'pwd', out: '/home/alex', desc: 'Aktueller Ordner' },
  { cmd: 'mkdir projekte', out: '', desc: 'Neuen Ordner erstellen' },
  { cmd: 'echo "Hallo Linux!"', out: 'Hallo Linux!', desc: 'Text ausgeben' },
  { cmd: 'uname -r', out: '6.8.0-59-generic', desc: 'Linux-Kernel-Version' },
];

function TerminalLine({ cmd, out, desc, delay, frame, active }) {
  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const cursor = frame > delay && active ? (Math.floor(frame * 0.5) % 2 === 0 ? '█' : ' ') : '';

  return (
    <div style={{ opacity, marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        <span style={{ color: '#22c55e', fontFamily: 'monospace', fontSize: 14, fontWeight: 700 }}>alex@linux:~$ </span>
        <span style={{ color: active ? 'white' : 'rgba(255,255,255,0.7)', fontFamily: 'monospace', fontSize: 14 }}>
          {cmd}{cursor}
        </span>
        <span style={{ marginLeft: 12, color: 'rgba(255,255,255,0.35)', fontFamily: 'system-ui, sans-serif', fontSize: 12 }}>
          # {desc}
        </span>
      </div>
      {out && (
        <div style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace', fontSize: 13, paddingLeft: 4, marginTop: 2 }}>
          {out}
        </div>
      )}
    </div>
  );
}

export function LinuxProbierenSceneV2() {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
  const activeIndex = Math.min(Math.floor((frame - 30) / 60), COMMANDS.length - 1);

  return (
    <AbsoluteFill>
      <PhotoBackground src="lifestyle_coding.jpg" tint="rgba(0,10,5,0.78)" brightness={0.8} />

      {/* Scanline effect */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 4px)',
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
          Linux<br /><span style={{ color: '#22c55e' }}>ausprobieren</span>
        </h2>
      </div>

      {/* Terminal */}
      <div style={{
        position: 'absolute', top: 220, left: 60, right: 220,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(34,197,94,0.3)',
        borderRadius: 16, padding: '20px 24px',
        boxShadow: '0 0 40px rgba(34,197,94,0.1)',
      }}>
        {/* Title bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
          {['#ef4444', '#f59e0b', '#22c55e'].map((c, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
          ))}
          <span style={{ marginLeft: 8, color: 'rgba(255,255,255,0.4)', fontSize: 13, fontFamily: 'monospace' }}>
            Terminal — alex@ubuntu
          </span>
        </div>

        {COMMANDS.map((c, i) => (
          <TerminalLine key={i} {...c} delay={30 + i * 55} frame={frame} active={i === activeIndex} />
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
          "Probier es einfach aus!"
        </p>
      </div>

      <Audio src={staticFile('audio/03-mia-webminal.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
