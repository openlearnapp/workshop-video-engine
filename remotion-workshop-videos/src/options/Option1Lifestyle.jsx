// Option 1: Echte Foto-Hintergründe + Lifestyle + Avatar
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Img, staticFile, Audio } from 'remotion';
import { SpeakerAvatar, VoiceBars } from '../compositions/LinuxLektion01/components/SpeakerAvatar.jsx';

function PhotoBg({ src, tint = 'rgba(0,8,25,0.65)' }) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 450], [1.06, 1.0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={staticFile(`images/${src}`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})` }} />
      <div style={{ position: 'absolute', inset: 0, background: tint }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 36, background: '#000' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 36, background: '#000' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.65) 100%)' }} />
    </AbsoluteFill>
  );
}

export function Option1Lifestyle() {
  const frame = useCurrentFrame();
  const fps = 30;

  const titleY = interpolate(spring({ frame, fps, config: { damping: 16, stiffness: 110 } }), [0, 1], [50, 0]);
  const titleOp = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const subOp = interpolate(frame, [22, 44], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOp = interpolate(frame, [50, 75], [0, 1], { extrapolateRight: 'clamp' });

  const tags = ['Betriebssystem', 'Open Source', 'Kostenlos', '96% aller Server'];

  return (
    <AbsoluteFill>
      <PhotoBg src="lifestyle_coding.jpg" />

      {/* Option label */}
      <div style={{ position: 'absolute', top: 44, left: 50, background: 'rgba(59,130,246,0.85)', borderRadius: 20, padding: '4px 14px', fontSize: 11, color: 'white', fontFamily: 'system-ui, sans-serif', fontWeight: 700, letterSpacing: '1px' }}>
        OPTION 1 — Lifestyle + Avatar
      </div>

      {/* Title */}
      <div style={{ position: 'absolute', top: '28%', left: 60, right: 320, opacity: titleOp, transform: `translateY(${titleY}px)` }}>
        <h1 style={{ margin: 0, color: 'white', fontSize: 78, fontWeight: 900, fontFamily: 'system-ui, sans-serif', letterSpacing: '-3px', lineHeight: 1.05, textShadow: '0 4px 40px rgba(0,0,0,0.9)' }}>
          Was ist<br /><span style={{ color: '#60a5fa' }}>Linux</span>?
        </h1>
        <p style={{ marginTop: 18, color: 'rgba(255,255,255,0.78)', fontSize: 20, fontFamily: 'system-ui, sans-serif', opacity: subOp, lineHeight: 1.55, textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}>
          Alles von Grund auf erklärt —<br />so einfach wie möglich
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 22, flexWrap: 'wrap', opacity: subOp }}>
          {tags.map((t, i) => (
            <span key={i} style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: '6px 15px', color: 'rgba(255,255,255,0.85)', fontSize: 13, fontFamily: 'system-ui, sans-serif' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Speaker */}
      <div style={{ position: 'absolute', bottom: 50, right: 55, opacity: avatarOp, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 20, padding: '16px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <SpeakerAvatar speaking={frame > 60} name="Alex · Kursleiter" size={100} />
        <VoiceBars active={frame > 60} />
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)', fontSize: 11, fontFamily: 'system-ui, sans-serif', textAlign: 'center', maxWidth: 130 }}>
          "Heute lernst du was Linux ist."
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ position: 'absolute', bottom: 36, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,0.1)' }}>
        <div style={{ height: '100%', width: `${(frame / 450) * 100}%`, background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)' }} />
      </div>

      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
