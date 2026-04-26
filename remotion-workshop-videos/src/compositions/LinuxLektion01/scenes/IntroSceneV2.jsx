import { AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, staticFile } from 'remotion';
import { PhotoBackground } from '../components/PhotoBackground.jsx';
import { SpeakerAvatar, VoiceBars } from '../components/SpeakerAvatar.jsx';

export function IntroSceneV2() {
  const frame = useCurrentFrame();
  const fps = 30;

  const titleY = interpolate(spring({ frame, fps, config: { damping: 16, stiffness: 120 } }), [0, 1], [60, 0]);
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const badgesOpacity = interpolate(frame, [45, 70], [0, 1], { extrapolateRight: 'clamp' });
  const avatarOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' });

  const tags = ['Betriebssystem', 'Open Source', 'Kostenlos', 'Überall dabei'];

  return (
    <AbsoluteFill>
      <PhotoBackground src="lifestyle_coding.jpg" tint="rgba(0,10,30,0.65)" />

      {/* Blue accent line top */}
      <div style={{
        position: 'absolute', top: 40, left: 0, right: 0, height: 3,
        background: 'linear-gradient(90deg, transparent, #3b82f6, #8b5cf6, transparent)',
        opacity: subtitleOpacity,
      }} />

      {/* Chapter label */}
      <div style={{
        position: 'absolute', top: 55, left: 60,
        opacity: subtitleOpacity,
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: 30, padding: '6px 18px',
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, fontFamily: 'system-ui, sans-serif' }}>
          Linux Grundlagen · Lektion 01
        </span>
      </div>

      {/* Main title */}
      <div style={{
        position: 'absolute',
        top: '30%', left: 60, right: 300,
        opacity: titleOpacity,
        transform: `translateY(${titleY}px)`,
      }}>
        <h1 style={{
          margin: 0, color: 'white',
          fontSize: 80, fontWeight: 900,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          letterSpacing: '-3px', lineHeight: 1.05,
          textShadow: '0 4px 40px rgba(0,0,0,0.8)',
        }}>
          Was ist<br />
          <span style={{ color: '#60a5fa' }}>Linux</span>?
        </h1>

        <p style={{
          marginTop: 20, color: 'rgba(255,255,255,0.75)',
          fontSize: 22, fontFamily: 'system-ui, sans-serif',
          opacity: subtitleOpacity, lineHeight: 1.5,
          textShadow: '0 2px 12px rgba(0,0,0,0.6)',
        }}>
          Alles von Grund auf erklärt — so einfach wie möglich
        </p>

        {/* Tag badges */}
        <div style={{
          display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap',
          opacity: badgesOpacity,
        }}>
          {tags.map((tag, i) => (
            <span key={i} style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 20, padding: '6px 16px',
              color: 'rgba(255,255,255,0.85)', fontSize: 14,
              fontFamily: 'system-ui, sans-serif',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Speaker avatar — bottom right */}
      <div style={{
        position: 'absolute', bottom: 55, right: 60,
        opacity: avatarOpacity,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 20, padding: '16px 20px',
      }}>
        <SpeakerAvatar speaking={frame > 80} name="Alex · Kursleiter" size={100} />
        <VoiceBars active={frame > 80} />
        <p style={{
          margin: 0, color: 'rgba(255,255,255,0.7)',
          fontSize: 11, fontFamily: 'system-ui, sans-serif',
          textAlign: 'center', maxWidth: 130,
        }}>
          "Heute lernst du, was ein Betriebssystem ist."
        </p>
      </div>

      <Audio src={staticFile('audio/00-intro-title.mp3')} startFrom={0} volume={0.8} />
    </AbsoluteFill>
  );
}
