// Option 3: Split-Screen — 45% Avatar links / 55% Content rechts (HeyGen-Stil)
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Img, staticFile, Audio } from 'remotion';
import { SpeakerAvatar, VoiceBars } from '../compositions/LinuxLektion01/components/SpeakerAvatar.jsx';

const SLIDES = [
  {
    title: 'Was ist Linux?',
    text: 'Linux ist ein freies Betriebssystem. Es läuft auf über 96% aller Server weltweit — und auf deinem Android-Handy.',
    color: '#3b82f6',
    icon: '🐧',
  },
  {
    title: 'Open Source',
    text: 'Jeder kann den Quellcode lesen, verändern und weitergeben. Das macht Linux sicher und kostenlos.',
    color: '#22c55e',
    icon: '🔓',
  },
  {
    title: 'Überall dabei',
    text: 'Von Smartphones über Supercomputer bis zu Autos und Smart-TVs — Linux ist überall.',
    color: '#a78bfa',
    icon: '🌍',
  },
];

function ContentCard({ slide, frame, startFrame }) {
  const localFrame = frame - startFrame;
  const op = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const x = interpolate(localFrame, [0, 25], [40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

  return (
    <div style={{ opacity: op, transform: `translateX(${x}px)`, padding: '40px 50px' }}>
      <div style={{ fontSize: 72, marginBottom: 20 }}>{slide.icon}</div>
      <h2 style={{ margin: 0, color: 'white', fontSize: 48, fontWeight: 900, fontFamily: 'system-ui, sans-serif', letterSpacing: '-2px', lineHeight: 1.1 }}>
        {slide.title.split(' ').map((w, i) => (
          <span key={i} style={{ color: i === slide.title.split(' ').length - 1 ? slide.color : 'white' }}>{w} </span>
        ))}
      </h2>
      <p style={{ marginTop: 20, color: 'rgba(255,255,255,0.75)', fontSize: 20, fontFamily: 'system-ui, sans-serif', lineHeight: 1.65, maxWidth: 520 }}>
        {slide.text}
      </p>
      {/* Accent line */}
      <div style={{ marginTop: 30, width: 60, height: 4, borderRadius: 2, background: slide.color }} />
    </div>
  );
}

export function Option3SplitScreen() {
  const frame = useCurrentFrame();
  const fps = 30;

  const slideIndex = Math.min(Math.floor(frame / 150), SLIDES.length - 1);
  const slide = SLIDES[slideIndex];
  const slideStart = slideIndex * 150;

  const avatarOp = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const dividerOp = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: 'clamp' });

  // Avatar side background changes with slide
  const bgLeft = slide.color + '18';

  return (
    <AbsoluteFill style={{ background: '#0d1117', display: 'flex', flexDirection: 'row' }}>

      {/* LEFT — Avatar (45%) */}
      <div style={{
        width: '45%', height: '100%', position: 'relative',
        background: `linear-gradient(135deg, ${bgLeft}, #0d1117)`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 20,
        borderRight: `2px solid ${slide.color}33`,
        overflow: 'hidden',
      }}>
        {/* Background photo */}
        <Img
          src={staticFile('images/lifestyle_coding.jpg')}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }}
        />

        <div style={{ position: 'relative', opacity: avatarOp, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <SpeakerAvatar speaking size={160} name="" />

          {/* Name plate */}
          <div style={{ background: slide.color, borderRadius: 30, padding: '8px 22px', textAlign: 'center' }}>
            <div style={{ color: 'white', fontWeight: 800, fontSize: 16, fontFamily: 'system-ui, sans-serif' }}>Alex</div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: 'system-ui, sans-serif' }}>Linux-Kursleiter</div>
          </div>

          <VoiceBars active />

          {/* Live indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontFamily: 'system-ui, sans-serif' }}>erklärt live</span>
          </div>
        </div>

        {/* Slide counter */}
        <div style={{ position: 'absolute', bottom: 50, display: 'flex', gap: 6 }}>
          {SLIDES.map((_, i) => (
            <div key={i} style={{ width: i === slideIndex ? 24 : 8, height: 8, borderRadius: 4, background: i === slideIndex ? slide.color : 'rgba(255,255,255,0.2)', transition: 'width 0.4s' }} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ width: 2, background: `linear-gradient(180deg, transparent, ${slide.color}, transparent)`, opacity: dividerOp }} />

      {/* RIGHT — Content (55%) */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <ContentCard slide={slide} frame={frame} startFrame={slideStart} />

        {/* Option label */}
        <div style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(34,197,94,0.85)', borderRadius: 20, padding: '4px 14px', fontSize: 11, color: 'white', fontFamily: 'system-ui, sans-serif', fontWeight: 700 }}>
          OPTION 3 — Split-Screen
        </div>
      </div>

      {/* Progress */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 3 }}>
        <div style={{ height: '100%', width: `${(frame / 450) * 100}%`, background: `linear-gradient(90deg,${slide.color},#8b5cf6)` }} />
      </div>

      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
