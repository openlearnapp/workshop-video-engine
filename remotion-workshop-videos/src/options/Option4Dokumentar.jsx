// Option 4: Dokumentar-Stil — Vollbild-Foto + Ken Burns + Netflix-Feeling
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Img, staticFile, Sequence, Audio } from 'remotion';

const CHAPTERS = [
  { photo: 'lifestyle_coding.jpg', title: 'Was ist Linux?', sub: 'Ein Betriebssystem, das die Welt verändert hat.', accent: '#e50914', from: 0, dur: 150 },
  { photo: 'lifestyle_server.jpg', title: '96% aller Server', sub: 'Jedes Mal wenn du das Internet nutzt, läuft Linux.', accent: '#e50914', from: 150, dur: 150 },
  { photo: 'lifestyle_chip.jpg', title: 'Open Source', sub: 'Frei, offen, sicher — für jeden zugänglich.', accent: '#e50914', from: 300, dur: 150 },
];

function Chapter({ chapter, localFrame }) {
  const { photo, title, sub, accent } = chapter;

  // Ken Burns — verschiedene Richtungen pro Kapitel
  const scale = interpolate(localFrame, [0, 150], [1.08, 1.0], { extrapolateRight: 'clamp' });
  const tx = interpolate(localFrame, [0, 150], [-1.5, 1.5], { extrapolateRight: 'clamp' });

  const titleOp = interpolate(localFrame, [20, 45], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(localFrame, [20, 45], [30, 0], { extrapolateRight: 'clamp' });
  const subOp = interpolate(localFrame, [40, 65], [0, 1], { extrapolateRight: 'clamp' });
  const lineW = interpolate(localFrame, [35, 80], [0, 120], { extrapolateRight: 'clamp' });

  // Fade out at end
  const fadeOut = interpolate(localFrame, [130, 150], [1, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Full-screen photo */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(`images/${photo}`)}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateX(${tx}%)`,
          }}
        />
      </AbsoluteFill>

      {/* Dark gradient — bottom heavy */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.15) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.4) 0%, transparent 60%)' }} />

      {/* Letterbox */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 50, background: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 50, background: '#000' }} />

      {/* Bottom text block */}
      <div style={{ position: 'absolute', bottom: 70, left: 70, right: 400 }}>
        {/* Red accent line */}
        <div style={{ width: lineW, height: 4, background: accent, borderRadius: 2, marginBottom: 16 }} />

        <h1 style={{
          margin: 0, color: 'white', fontSize: 64, fontWeight: 900,
          fontFamily: 'Georgia, serif', letterSpacing: '-1px', lineHeight: 1.1,
          opacity: titleOp, transform: `translateY(${titleY}px)`,
          textShadow: '0 4px 30px rgba(0,0,0,1)',
        }}>
          {title}
        </h1>
        <p style={{
          marginTop: 14, color: 'rgba(255,255,255,0.72)', fontSize: 20,
          fontFamily: 'Georgia, serif', lineHeight: 1.55,
          opacity: subOp, textShadow: '0 2px 12px rgba(0,0,0,0.8)',
        }}>
          {sub}
        </p>
      </div>

      {/* TOP: Branding wie Netflix */}
      <div style={{ position: 'absolute', top: 58, left: 70, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ background: accent, borderRadius: 6, padding: '4px 12px' }}>
          <span style={{ color: 'white', fontWeight: 900, fontSize: 16, fontFamily: 'system-ui, sans-serif', letterSpacing: '2px' }}>LINUX</span>
        </div>
        <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontFamily: 'system-ui, sans-serif' }}>Grundlagen · Lektion 01</span>
      </div>
    </AbsoluteFill>
  );
}

export function Option4Dokumentar() {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* Option label */}
      <div style={{ position: 'absolute', top: 58, right: 70, zIndex: 10, background: 'rgba(229,9,20,0.85)', borderRadius: 20, padding: '4px 14px', fontSize: 11, color: 'white', fontFamily: 'system-ui, sans-serif', fontWeight: 700 }}>
        OPTION 4 — Dokumentar-Stil
      </div>

      {CHAPTERS.map((ch, i) => (
        <Sequence key={i} from={ch.from} durationInFrames={ch.dur}>
          <Chapter chapter={ch} localFrame={frame - ch.from} />
        </Sequence>
      ))}

      {/* Chapter dots */}
      <div style={{ position: 'absolute', bottom: 58, right: 70, display: 'flex', gap: 6 }}>
        {CHAPTERS.map((_, i) => {
          const active = frame >= CHAPTERS[i].from && frame < (CHAPTERS[i + 1]?.from ?? 450);
          return <div key={i} style={{ width: active ? 24 : 8, height: 4, borderRadius: 2, background: active ? '#e50914' : 'rgba(255,255,255,0.3)' }} />;
        })}
      </div>

      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
