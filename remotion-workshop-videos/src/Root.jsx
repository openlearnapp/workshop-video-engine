import { Composition, registerRoot } from 'remotion';
import { LinuxLektion01, TOTAL_FRAMES } from './compositions/LinuxLektion01/index.jsx';
import { LinuxLektion01V2, TOTAL_FRAMES_V2 } from './compositions/LinuxLektion01/indexV2.jsx';
import { Hardware3DDemo, DEMO_DURATION } from './compositions/LinuxLektion01/scenes/Hardware3DExplode.jsx';
import { Option1Lifestyle } from './options/Option1Lifestyle.jsx';
import { Option2Cinematic3D } from './options/Option2Cinematic3D.jsx';
import { Option3SplitScreen } from './options/Option3SplitScreen.jsx';
import { Option4Dokumentar } from './options/Option4Dokumentar.jsx';
import { Option5Terminal } from './options/Option5Terminal.jsx';

export const RemotionRoot = () => {
  return (
    <>
      {/* ══ 5 STIL-OPTIONEN zum Vergleichen ══ */}

      <Composition
        id="Option1-Lifestyle"
        component={Option1Lifestyle}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
      />

      <Composition
        id="Option2-Cinematic3D"
        component={Option2Cinematic3D}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
      />

      <Composition
        id="Option3-SplitScreen"
        component={Option3SplitScreen}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
      />

      <Composition
        id="Option4-Dokumentar"
        component={Option4Dokumentar}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
      />

      <Composition
        id="Option5-Terminal"
        component={Option5Terminal}
        durationInFrames={450}
        fps={30}
        width={1280}
        height={720}
      />

      {/* ══ Komplette Lektion (V2 mit Lifestyle-Fotos) ══ */}
      <Composition
        id="LinuxLektion01-V2"
        component={LinuxLektion01V2}
        durationInFrames={TOTAL_FRAMES_V2}
        fps={30}
        width={1280}
        height={720}
      />

      {/* ══ Alt ══ */}
      <Composition
        id="LinuxLektion01"
        component={LinuxLektion01}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="Hardware3DDemo"
        component={Hardware3DDemo}
        durationInFrames={DEMO_DURATION}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};

registerRoot(RemotionRoot);
