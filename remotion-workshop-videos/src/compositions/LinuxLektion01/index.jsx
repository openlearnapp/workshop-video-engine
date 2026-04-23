import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { colors } from '../../design/tokens.js';
import { IntroScene } from './scenes/IntroScene.jsx';
import { MotherboardScene3D, MOTHERBOARD_3D_DURATION } from './scenes/MotherboardScene3D.jsx';
import { LinuxUeberallScene } from './scenes/LinuxUeberallScene.jsx';
import { LinuxProbierenScene } from './scenes/LinuxProbierenScene.jsx';
import { VariantenScene } from './scenes/VariantenScene.jsx';
import { DateisystemScene } from './scenes/DateisystemScene.jsx';

// Scene durations in frames (30fps) — based on actual audio file lengths
const SCENES = [
  { name: 'Intro',          duration: 350 },
  { name: 'Betriebssystem', duration: MOTHERBOARD_3D_DURATION },
  { name: 'LinuxUeberall',  duration: 2060 },
  { name: 'LinuxProbieren', duration: 1010 },
  { name: 'Varianten',      duration: 1220 },
  { name: 'Dateisystem',    duration: 1420 },
];

let offset = 0;
const SCENE_STARTS = SCENES.map(s => { const start = offset; offset += s.duration; return start; });
export const TOTAL_FRAMES = offset;

function ChapterDots() {
  const frame = useCurrentFrame();

  const currentSceneIndex = SCENE_STARTS.findIndex((start, i) => {
    const end = SCENE_STARTS[i + 1] ?? TOTAL_FRAMES;
    return frame >= start && frame < end;
  });

  if (currentSceneIndex <= 0) return null;

  const sceneColors = ['', colors.blue, colors.green, colors.purple, colors.orange, colors.green];

  return (
    <div style={{
      position: 'absolute', bottom: 14, left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex', gap: 6, alignItems: 'center',
      background: colors.bg + 'cc',
      borderRadius: 20, padding: '4px 10px',
    }}>
      {SCENES.slice(1).map((_, i) => (
        <div key={i} style={{
          width: i === currentSceneIndex - 1 ? 28 : 7,
          height: 7, borderRadius: 4,
          background: i === currentSceneIndex - 1
            ? sceneColors[i + 1]
            : colors.bgPanel,
          transition: 'width 0.4s ease',
        }} />
      ))}
    </div>
  );
}

export function LinuxLektion01() {
  const frame = useCurrentFrame();

  const fade = (sceneIndex) => {
    const start = SCENE_STARTS[sceneIndex];
    const dur = SCENES[sceneIndex].duration;
    const fadeIn = interpolate(frame - start, [0, 18], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
    const fadeOut = interpolate(frame - start, [dur - 18, dur], [1, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
    return Math.min(fadeIn, fadeOut);
  };

  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <Sequence from={SCENE_STARTS[0]} durationInFrames={SCENES[0].duration}>
        <AbsoluteFill style={{ opacity: fade(0) }}><IntroScene /></AbsoluteFill>
      </Sequence>

      <Sequence from={SCENE_STARTS[1]} durationInFrames={SCENES[1].duration}>
        <AbsoluteFill style={{ opacity: fade(1) }}><MotherboardScene3D /></AbsoluteFill>
      </Sequence>

      <Sequence from={SCENE_STARTS[2]} durationInFrames={SCENES[2].duration}>
        <AbsoluteFill style={{ opacity: fade(2) }}><LinuxUeberallScene /></AbsoluteFill>
      </Sequence>

      <Sequence from={SCENE_STARTS[3]} durationInFrames={SCENES[3].duration}>
        <AbsoluteFill style={{ opacity: fade(3) }}><LinuxProbierenScene /></AbsoluteFill>
      </Sequence>

      <Sequence from={SCENE_STARTS[4]} durationInFrames={SCENES[4].duration}>
        <AbsoluteFill style={{ opacity: fade(4) }}><VariantenScene /></AbsoluteFill>
      </Sequence>

      <Sequence from={SCENE_STARTS[5]} durationInFrames={SCENES[5].duration}>
        <AbsoluteFill style={{ opacity: fade(5) }}><DateisystemScene /></AbsoluteFill>
      </Sequence>

      <ChapterDots />
    </AbsoluteFill>
  );
}
