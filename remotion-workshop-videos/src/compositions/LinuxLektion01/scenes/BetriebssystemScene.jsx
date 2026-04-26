import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile, Sequence } from 'remotion';
import { colors } from '../../../design/tokens.js';
import { AvatarCard } from '../components/Avatar.jsx';
import { TypewriterText } from '../components/SpeechBubble.jsx';
import { CPUChip, RAMStick, GPUCard, SSDChip, MotherboardFull } from '../components/HardwareComponents.jsx';

// Audio durations in frames (at 30fps) — measured from actual files
const T = {
  platine: 0,         // 401f
  explode: 420,       // starts after platine ends (420 = 401+19 gap)
  cpu: 660,           // starts after explode ends (420+212+28)
  ram: 1280,          // 660+594+26
  gpu: 1870,          // 1280+565+25
  ssd: 2380,          // 1870+486+24
  os_intro: 2850,     // 2380+450+20
  os_def: 3510,       // 2850+626+34
};

export const BETRIEBSSYSTEM_DURATION = 4250;  // 3510+695+45

// OS Layers stacking animation
function OSLayers({ startFrame }) {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);

  const layers = [
    { label: 'Deine Programme', sub: 'Browser · Spiele · Office · Musik', color: colors.orange, icon: '📱', delay: 0 },
    { label: 'Linux Betriebssystem', sub: 'Das Herzstück — koordiniert alles', color: colors.blue, icon: '🐧', delay: 30 },
    { label: 'Hardware', sub: 'CPU · RAM · GPU · SSD · Netzteil', color: colors.green, icon: '⚙️', delay: 60 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 460 }}>
      {layers.map((layer, i) => {
        const layerLocal = Math.max(0, local - layer.delay);
        const scale = spring({ frame: layerLocal, fps: 30, config: { damping: 14, stiffness: 180 } });
        const opacity = interpolate(layerLocal, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

        return (
          <div key={i} style={{
            opacity,
            transform: `scaleX(${scale})`,
            transformOrigin: 'left center',
            background: layer.color + '15',
            border: `2px solid ${layer.color}`,
            borderRadius: 14,
            padding: '14px 20px',
            display: 'flex', alignItems: 'center', gap: 16,
            boxShadow: `0 4px 20px ${layer.color}22`,
          }}>
            <span style={{ fontSize: 28 }}>{layer.icon}</span>
            <div>
              <div style={{ color: layer.color, fontSize: 17, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
                {layer.label}
              </div>
              <div style={{ color: colors.textMuted, fontSize: 12, fontFamily: 'system-ui, sans-serif', marginTop: 2 }}>
                {layer.sub}
              </div>
            </div>
            {i === 1 && (
              <div style={{
                marginLeft: 'auto',
                background: colors.blue + '20',
                border: `1px solid ${colors.blue}`,
                borderRadius: 6, padding: '3px 8px',
                color: colors.blue, fontSize: 11, fontWeight: 700,
                fontFamily: 'system-ui, sans-serif',
              }}>
                LINUX
              </div>
            )}
          </div>
        );
      })}
      {local > 90 && (
        <div style={{
          opacity: interpolate(local, [90, 110], [0, 1], { extrapolateRight: 'clamp' }),
          textAlign: 'center',
          color: colors.textMuted,
          fontSize: 13,
          fontFamily: 'system-ui, sans-serif',
          marginTop: 6,
          padding: '8px',
          borderTop: `1px solid ${colors.border}`,
        }}>
          ↑ Linux sitzt in der Mitte — wie ein Manager zwischen Teams
        </div>
      )}
    </div>
  );
}

// Big component focus card with real SVG
function ComponentFocusCard({ id, title, subtitle, explanation, color, startFrame }) {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);

  const slideIn = spring({ frame: local, fps: 30, config: { damping: 14, stiffness: 160 } });
  const opacity = interpolate(local, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  const componentMap = {
    cpu: <CPUChip size={140} glowing frame={frame} />,
    ram: <RAMStick size={200} glowing frame={frame} />,
    gpu: <GPUCard size={220} glowing frame={frame} />,
    ssd: <SSDChip size={200} glowing frame={frame} />,
  };

  return (
    <div style={{ perspective: '600px' }}>
    <div style={{
      opacity,
      transform: `translateX(${(1 - slideIn) * 40}px) rotateY(${Math.sin(frame * 0.02) * 4}deg) rotateX(${Math.sin(frame * 0.015) * 2}deg)`,
      transformStyle: 'preserve-3d',
      background: color + '12',
      border: `2px solid ${color}`,
      borderRadius: 18,
      padding: '20px 24px',
      boxShadow: `0 8px 40px ${color}22`,
    }}>
      {/* Component image */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        {componentMap[id]}
      </div>

      <div style={{ color, fontSize: 20, fontWeight: 900, fontFamily: 'system-ui, sans-serif', marginBottom: 4 }}>
        {title}
      </div>
      <div style={{ color: colors.textMuted, fontSize: 13, fontFamily: 'system-ui, sans-serif', marginBottom: 12 }}>
        {subtitle}
      </div>
      <TypewriterText
        text={explanation}
        startFrame={startFrame + 8}
        color={colors.text}
        fontSize={14}
      />
    </div>
    </div>
  );
}

export function BetriebssystemScene() {
  const frame = useCurrentFrame();

  const explodeStart = T.explode;
  const explodeEnd = T.explode + 60;
  const reassembleStart = T.os_intro;
  const reassembleEnd = T.os_intro + 60;

  const explodeProgress = interpolate(frame, [explodeStart, explodeEnd], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const reassembleProgress = interpolate(frame, [reassembleStart, reassembleEnd], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const boardExplode = explodeProgress * (1 - reassembleProgress);

  // Which component is focused based on audio timeline
  const focusComponent =
    frame >= T.cpu && frame < T.ram ? 'cpu' :
    frame >= T.ram && frame < T.gpu ? 'ram' :
    frame >= T.gpu && frame < T.ssd ? 'gpu' :
    frame >= T.ssd && frame < T.os_intro ? 'ssd' : null;

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const progressWidth = interpolate(frame, [0, BETRIEBSSYSTEM_DURATION], [0, 100]);

  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      {/* Sequential audio — each plays when its timestamp is reached */}
      <Sequence from={T.platine} durationInFrames={406}>
        <Audio src={staticFile('audio/01-alex-platine.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.explode} durationInFrames={217}>
        <Audio src={staticFile('audio/01-alex-explode.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.cpu} durationInFrames={599}>
        <Audio src={staticFile('audio/01-cpu-erklaerung.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.ram} durationInFrames={570}>
        <Audio src={staticFile('audio/01-ram-erklaerung.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.gpu} durationInFrames={491}>
        <Audio src={staticFile('audio/01-gpu-erklaerung.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.ssd} durationInFrames={455}>
        <Audio src={staticFile('audio/01-ssd-erklaerung.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.os_intro} durationInFrames={631}>
        <Audio src={staticFile('audio/01-alex-betriebssystem.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={T.os_def} durationInFrames={700}>
        <Audio src={staticFile('audio/01-betriebssystem-definition.mp3')} startFrom={0} />
      </Sequence>

      {/* Progress bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: colors.bgPanel,
      }}>
        <div style={{ height: '100%', width: `${progressWidth}%`, background: colors.blue, boxShadow: `0 0 6px ${colors.blue}` }} />
      </div>

      {/* Section header */}
      <div style={{
        position: 'absolute', top: 16, left: 40,
        opacity: titleOpacity,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: colors.blue, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 15, fontWeight: 900, color: colors.bg,
        }}>1</div>
        <span style={{ color: colors.blue, fontSize: 19, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Linux — die Software, die alles steuert
        </span>
      </div>

      {/* Main layout */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', padding: '65px 36px 30px',
        gap: 36,
      }}>

        {/* ── LEFT: Visual area ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

          {/* Phase 1 & 2: Motherboard */}
          {frame < T.cpu && (
            <div style={{
              opacity: interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <MotherboardFull
                size={440}
                explodeProgress={boardExplode}
                focusComponent={null}
                frame={frame}
              />
            </div>
          )}

          {/* Phase 3: CPU detail */}
          {frame >= T.cpu && frame < T.ram && (
            <ComponentFocusCard
              id="cpu"
              title="CPU — Das Gehirn"
              subtitle="Central Processing Unit"
              explanation="Die CPU berechnet ALLES. Jeden Klick, jede Berechnung, jeden Schritt. Sie ist der wichtigste Teil — ohne sie passiert absolut nichts."
              color={colors.blue}
              startFrame={T.cpu}
            />
          )}

          {/* Phase 4: RAM detail */}
          {frame >= T.ram && frame < T.gpu && (
            <ComponentFocusCard
              id="ram"
              title="RAM — Das Kurzzeitgedächtnis"
              subtitle="Random Access Memory"
              explanation="RAM merkt sich was gerade offen ist. Wenn du 10 Browser-Tabs aufhast, liegen die alle im RAM. PC ausschalten? RAM vergisst alles — wie ein Whiteboard."
              color={colors.green}
              startFrame={T.ram}
            />
          )}

          {/* Phase 5: GPU detail */}
          {frame >= T.gpu && frame < T.ssd && (
            <ComponentFocusCard
              id="gpu"
              title="GPU — Die Grafikkarte"
              subtitle="Graphics Processing Unit"
              explanation="Die GPU berechnet alles was du SIEHST. Jedes Pixel auf deinem Bildschirm, jedes 3D-Spiel, jedes Video. Sie ist extrem schnell bei visuellen Berechnungen."
              color={colors.purple}
              startFrame={T.gpu}
            />
          )}

          {/* Phase 6: SSD detail */}
          {frame >= T.ssd && frame < T.os_intro && (
            <ComponentFocusCard
              id="ssd"
              title="SSD — Das Langzeitgedächtnis"
              subtitle="Solid State Drive"
              explanation="Die SSD speichert alles DAUERHAFT. Fotos, Videos, Programme, Dokumente — alles bleibt auch nach dem Ausschalten. 10x schneller als alte Festplatten."
              color={colors.orange}
              startFrame={T.ssd}
            />
          )}

          {/* Phase 7+8: OS Layers */}
          {frame >= T.os_intro && (
            <div style={{
              opacity: interpolate(frame, [T.os_intro, T.os_intro + 30], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <OSLayers startFrame={T.os_intro + 30} />
            </div>
          )}
        </div>

        {/* ── RIGHT: Avatar + Explanation ── */}
        <div style={{ width: 350, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
          <AvatarCard type="alex" speaking={true} size={120} />

          {/* Phase 1: Platine intro text */}
          {frame < T.explode && (
            <div style={{
              background: colors.bgCard, border: `2px solid ${colors.blue}`,
              borderRadius: 16, padding: '16px 20px',
              opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <TypewriterText
                text="Das ist eine echte Hauptplatine — das Herz eines Computers. Jeder dieser Teile hat eine ganz bestimmte Aufgabe. Schauen wir sie uns einzeln an!"
                startFrame={15}
                color={colors.text}
                fontSize={15}
              />
            </div>
          )}

          {/* Phase 2: Explode text */}
          {frame >= T.explode && frame < T.cpu && (
            <div style={{
              background: colors.bgCard, border: `2px solid ${colors.blue}`,
              borderRadius: 16, padding: '16px 20px',
              opacity: interpolate(frame, [T.explode, T.explode + 20], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <TypewriterText
                text="Ich nehme alle Teile raus — so können wir jeden einzeln genau anschauen. Fangen wir mit dem wichtigsten an!"
                startFrame={T.explode + 5}
                color={colors.text}
                fontSize={15}
              />
            </div>
          )}

          {/* Component phases: quick summary card */}
          {focusComponent && (
            <div style={{
              background: colors.bgPanel, border: `1px solid ${colors.border}`,
              borderRadius: 12, padding: '12px 16px',
              opacity: interpolate(frame, [
                focusComponent === 'cpu' ? T.cpu : focusComponent === 'ram' ? T.ram : focusComponent === 'gpu' ? T.gpu : T.ssd,
                (focusComponent === 'cpu' ? T.cpu : focusComponent === 'ram' ? T.ram : focusComponent === 'gpu' ? T.gpu : T.ssd) + 30
              ], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <div style={{ color: colors.textMuted, fontSize: 12, fontFamily: 'system-ui, sans-serif', lineHeight: 1.6 }}>
                {focusComponent === 'cpu' && '💡 Alle 4 Kerne, 8 Threads. In 1 Sekunde: Milliarden Berechnungen.'}
                {focusComponent === 'ram' && '💡 Mehr RAM = mehr Tabs, mehr Programme gleichzeitig offen.'}
                {focusComponent === 'gpu' && '💡 Eine moderne GPU hat TAUSENDE kleine Kerne für Parallelberechnungen.'}
                {focusComponent === 'ssd' && '💡 SSD: 3.500 MB/s. Alte HDD: 100 MB/s. 35x schneller!'}
              </div>
            </div>
          )}

          {/* Phase 7+8: OS summary */}
          {frame >= T.os_intro && (
            <div style={{
              background: colors.blue + '12', border: `2px solid ${colors.blue}`,
              borderRadius: 16, padding: '16px 20px',
              opacity: interpolate(frame, [T.os_intro, T.os_intro + 20], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <div style={{ color: colors.blue, fontSize: 14, fontWeight: 700, fontFamily: 'system-ui, sans-serif', marginBottom: 8 }}>
                💡 Der fehlende Baustein
              </div>
              <TypewriterText
                text={frame >= T.os_def
                  ? "Linux ist genau dieses Betriebssystem — der Manager zwischen deinen Programmen und der Hardware. Und er ist für jeden kostenlos!"
                  : "Alle Teile sind da. Aber wer koordiniert sie? Wer sagt der CPU was sie rechnen soll? Wer gibt dem Programm Zugriff auf den RAM?"
                }
                startFrame={frame >= T.os_def ? T.os_def + 5 : T.os_intro + 5}
                color={colors.text}
                fontSize={14}
              />
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
