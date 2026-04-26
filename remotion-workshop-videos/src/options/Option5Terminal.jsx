// Option 5: Terminal-Film — Matrix/Hacker-Ästhetik, pures Code-Feeling
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';

// Falling code rain column
function RainColumn({ x, speed, chars, startFrame }) {
  const frame = useCurrentFrame();
  const CHARSET = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ01LINUX';

  return (
    <div style={{ position: 'absolute', left: x, top: 0, display: 'flex', flexDirection: 'column', gap: 2, fontFamily: 'monospace', fontSize: 13, userSelect: 'none' }}>
      {Array.from({ length: chars }, (_, i) => {
        const t = (frame - startFrame) * speed;
        const charIdx = Math.floor((t + i * 7.3) % CHARSET.length);
        const y = ((t + i * 22) % 760) - 20;
        const opacity = Math.max(0, 1 - Math.abs(i - (t / 22 % chars)) / 8);
        const isHead = i === Math.floor(t / 22 % chars);
        return (
          <div key={i} style={{
            position: 'absolute', top: y,
            color: isHead ? '#ffffff' : `rgba(0,255,70,${opacity * 0.6})`,
            textShadow: isHead ? '0 0 8px #00ff46' : 'none',
          }}>
            {CHARSET[charIdx]}
          </div>
        );
      })}
    </div>
  );
}

const LINES = [
  { delay: 0,   text: '$ uname -a', color: '#22c55e', prefix: true },
  { delay: 30,  text: 'Linux ubuntu 6.8.0-59-generic #63-Ubuntu SMP x86_64 GNU/Linux', color: 'rgba(255,255,255,0.7)', prefix: false },
  { delay: 70,  text: '$ cat /etc/os-release', color: '#22c55e', prefix: true },
  { delay: 100, text: 'NAME="Ubuntu" VERSION="24.04 LTS" ID=ubuntu ID_LIKE=debian', color: 'rgba(255,255,255,0.7)', prefix: false },
  { delay: 140, text: '$ echo "Linux ist überall"', color: '#22c55e', prefix: true },
  { delay: 170, text: 'Linux ist überall', color: '#60a5fa', prefix: false },
  { delay: 210, text: '$ top -n1 | grep -i linux', color: '#22c55e', prefix: true },
  { delay: 240, text: '96% Server · 100% Supercomputer · 72% Cloud · Android', color: '#f59e0b', prefix: false },
];

function TerminalLine({ line, frame }) {
  const { delay, text, color, prefix } = line;
  const localFrame = frame - delay;
  if (localFrame < 0) return null;

  // Typewriter effect
  const chars = Math.floor(localFrame * 2.5);
  const displayed = text.slice(0, chars);
  const cursor = chars < text.length ? '█' : (Math.floor(localFrame * 0.5) % 2 === 0 && prefix ? '█' : '');

  return (
    <div style={{ marginBottom: 6, display: 'flex', gap: 0, alignItems: 'center' }}>
      {prefix && <span style={{ color: '#22c55e', fontFamily: 'monospace', fontSize: 15 }}>alex@linux:~$ </span>}
      <span style={{ color, fontFamily: 'monospace', fontSize: 15 }}>{displayed}{cursor}</span>
    </div>
  );
}

export function Option5Terminal() {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
  const titleScale = spring({ frame: Math.max(0, frame - 20), fps: 30, config: { damping: 14, stiffness: 90 } });
  const terminalOp = interpolate(frame, [50, 75], [0, 1], { extrapolateRight: 'clamp' });

  // Rain columns
  const columns = Array.from({ length: 22 }, (_, i) => ({
    x: i * 60, speed: 0.4 + (i % 5) * 0.08, chars: 20, startFrame: i * 3,
  }));

  return (
    <AbsoluteFill style={{ background: '#000d00' }}>

      {/* Matrix rain — subtle */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.18, overflow: 'hidden' }}>
        {columns.map((c, i) => <RainColumn key={i} {...c} />)}
      </div>

      {/* Scanlines */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 1px, transparent 1px, transparent 3px)', pointerEvents: 'none' }} />

      {/* Vignette */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.8) 100%)' }} />

      {/* Option label */}
      <div style={{ position: 'absolute', top: 20, left: 50, background: 'rgba(34,197,94,0.85)', borderRadius: 20, padding: '4px 14px', fontSize: 11, color: '#000', fontFamily: 'monospace', fontWeight: 700 }}>
        OPTION 5 — Terminal-Film
      </div>

      {/* Big title — top center */}
      <div style={{ position: 'absolute', top: 55, left: 0, right: 0, textAlign: 'center', opacity: titleOp, transform: `scale(${titleScale})` }}>
        <div style={{ fontSize: 11, color: '#22c55e', fontFamily: 'monospace', letterSpacing: '5px', marginBottom: 8 }}>
          ═══════════[ LINUX GRUNDLAGEN ]═══════════
        </div>
        <h1 style={{ margin: 0, color: '#00ff46', fontSize: 56, fontWeight: 900, fontFamily: 'monospace', letterSpacing: '-1px', textShadow: '0 0 30px rgba(0,255,70,0.5)' }}>
          Was ist Linux?
        </h1>
        <div style={{ fontSize: 11, color: '#22c55e', fontFamily: 'monospace', letterSpacing: '5px', marginTop: 8 }}>
          ══════════════════════════════════════════
        </div>
      </div>

      {/* Terminal block */}
      <div style={{
        position: 'absolute', top: 200, left: 60, right: 60,
        background: 'rgba(0,20,0,0.75)', backdropFilter: 'blur(4px)',
        border: '1px solid rgba(0,255,70,0.3)', borderRadius: 8, padding: '20px 24px',
        opacity: terminalOp,
        boxShadow: '0 0 30px rgba(0,255,70,0.08), inset 0 0 30px rgba(0,0,0,0.5)',
      }}>
        {/* Title bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, borderBottom: '1px solid rgba(0,255,70,0.15)', paddingBottom: 10 }}>
          {['#ef4444', '#f59e0b', '#22c55e'].map((c, i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
          <span style={{ color: 'rgba(0,255,70,0.5)', fontSize: 12, fontFamily: 'monospace', marginLeft: 6 }}>Terminal — Linux Lektion 01</span>
        </div>

        {LINES.map((line, i) => <TerminalLine key={i} line={line} frame={frame} />)}
      </div>

      {/* Bottom stat bar */}
      <div style={{ position: 'absolute', bottom: 20, left: 60, right: 60, display: 'flex', justifyContent: 'space-between', opacity: interpolate(frame, [300, 340], [0, 1], { extrapolateRight: 'clamp' }) }}>
        {['Kernel: 6.8.0', 'Arch: x86_64', 'Uptime: 42 days', 'Processes: 312', 'Load: 0.42'].map((s, i) => (
          <span key={i} style={{ color: 'rgba(0,255,70,0.4)', fontSize: 12, fontFamily: 'monospace' }}>{s}</span>
        ))}
      </div>

      {/* Progress */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'rgba(0,255,70,0.15)' }}>
        <div style={{ height: '100%', width: `${(frame / 450) * 100}%`, background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
      </div>

      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
