import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { IntroSceneV2 } from './scenes/IntroSceneV2.jsx';
import { BetriebssystemSceneV2 } from './scenes/BetriebssystemSceneV2.jsx';
import { LinuxUeberallSceneV2 } from './scenes/LinuxUeberallSceneV2.jsx';
import { LinuxProbierenSceneV2 } from './scenes/LinuxProbierenSceneV2.jsx';
import { VariantenSceneV2 } from './scenes/VariantenSceneV2.jsx';
import { DateisystemSceneV2 } from './scenes/DateisystemSceneV2.jsx';

// Echte Lifestyle-Foto-Hintergründe + animierter Speaker-Avatar
const SCENES = [
  { name: 'Intro',           duration: 180, color: '#60a5fa' },
  { name: 'Betriebssystem',  duration: 270, color: '#60a5fa' },
  { name: 'Linux überall',   duration: 270, color: '#22c55e' },
  { name: 'Ausprobieren',    duration: 270, color: '#22c55e' },
  { name: 'Varianten',       duration: 270, color: '#a78bfa' },
  { name: 'Dateisystem',     duration: 270, color: '#22c55e' },
];

let off = 0;
const STARTS = SCENES.map(s => { const o = off; off += s.duration; return o; });
export const TOTAL_FRAMES_V2 = off;

function ProgressBar() {
  const frame = useCurrentFrame();
  const total = TOTAL_FRAMES_V2;
  const progress = frame / total;
  const currentIdx = STARTS.findIndex((s, i) => frame >= s && frame < (STARTS[i + 1] ?? total));

  return (
    <>
      {/* Progress bar */}
      <div style={{
        position: 'absolute', bottom: 40, left: 0, right: 0,
        height: 3,
        background: 'rgba(255,255,255,0.1)',
      }}>
        <div style={{
          height: '100%',
          width: `${progress * 100}%`,
          background: `linear-gradient(90deg, #3b82f6, #8b5cf6)`,
        }} />
      </div>

      {/* Chapter name */}
      <div style={{
        position: 'absolute', bottom: 48, left: 60,
        color: 'rgba(255,255,255,0.45)',
        fontSize: 11, fontFamily: 'system-ui, sans-serif',
        letterSpacing: '2px', textTransform: 'uppercase',
      }}>
        {SCENES[currentIdx]?.name}
      </div>

      {/* Chapter dots */}
      <div style={{
        position: 'absolute', bottom: 46, left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', gap: 6, alignItems: 'center',
      }}>
        {SCENES.map((s, i) => (
          <div key={i} style={{
            width: i === currentIdx ? 24 : 6, height: 6,
            borderRadius: 3,
            background: i === currentIdx ? s.color : 'rgba(255,255,255,0.2)',
            transition: 'width 0.4s',
          }} />
        ))}
      </div>
    </>
  );
}

function fade(frame, start, dur) {
  const fadeIn = interpolate(frame - start, [0, 16], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const fadeOut = interpolate(frame - start, [dur - 16, dur], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  return Math.min(fadeIn, fadeOut);
}

export function LinuxLektion01V2() {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Sequence from={STARTS[0]} durationInFrames={SCENES[0].duration}>
        <AbsoluteFill style={{ opacity: fade(frame, STARTS[0], SCENES[0].duration) }}>
          <IntroSceneV2 />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={STARTS[1]} durationInFrames={SCENES[1].duration}>
        <AbsoluteFill style={{ opacity: fade(frame, STARTS[1], SCENES[1].duration) }}>
          <BetriebssystemSceneV2 />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={STARTS[2]} durationInFrames={SCENES[2].duration}>
        <AbsoluteFill style={{ opacity: fade(frame, STARTS[2], SCENES[2].duration) }}>
          <LinuxUeberallSceneV2 />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={STARTS[3]} durationInFrames={SCENES[3].duration}>
        <AbsoluteFill style={{ opacity: fade(frame, STARTS[3], SCENES[3].duration) }}>
          <LinuxProbierenSceneV2 />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={STARTS[4]} durationInFrames={SCENES[4].duration}>
        <AbsoluteFill style={{ opacity: fade(frame, STARTS[4], SCENES[4].duration) }}>
          <VariantenSceneV2 />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={STARTS[5]} durationInFrames={SCENES[5].duration}>
        <AbsoluteFill style={{ opacity: fade(frame, STARTS[5], SCENES[5].duration) }}>
          <DateisystemSceneV2 />
        </AbsoluteFill>
      </Sequence>

      <ProgressBar />
    </AbsoluteFill>
  );
}
