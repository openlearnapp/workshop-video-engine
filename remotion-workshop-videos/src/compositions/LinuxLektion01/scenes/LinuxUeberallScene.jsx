import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile, Sequence } from 'remotion';
import { colors } from '../../../design/tokens.js';
import { AvatarCard } from '../components/Avatar.jsx';
import { TypewriterText } from '../components/SpeechBubble.jsx';

const useCases = [
  { icon: '🌐', label: 'Webserver', sublabel: '96% aller Server weltweit', color: colors.blue, angle: 0 },
  { icon: '📱', label: 'Android', sublabel: 'Dein Handy läuft auf Linux', color: colors.green, angle: 60 },
  { icon: '🚀', label: 'SpaceX', sublabel: 'Raketen-Computer', color: colors.orange, angle: 120 },
  { icon: '☁️', label: 'Cloud', sublabel: 'AWS, Google Cloud', color: colors.purple, angle: 180 },
  { icon: '🏠', label: 'Smart Home', sublabel: 'Alexa, Smart-TV', color: colors.yellow, angle: 240 },
  { icon: '🍓', label: 'Raspberry Pi', sublabel: '35€ Mini-Computer', color: colors.red, angle: 300 },
];

function UseCaseBubble({ icon, label, sublabel, color, angle, visibleFromFrame }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - visibleFromFrame);

  const scale = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 12, stiffness: 200, mass: 0.7 },
  });

  const pulse = Math.sin(frame * 0.05 + angle) * 0.03 + 1;

  return (
    <div style={{
      opacity: scale > 0.01 ? 1 : 0,
      transform: `scale(${scale * pulse})`,
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 8,
      cursor: 'default',
    }}>
      <div style={{
        width: 80, height: 80,
        borderRadius: '50%',
        background: color + '1a',
        border: `2px solid ${color}`,
        boxShadow: `0 0 20px ${color}33`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 34,
      }}>
        {icon}
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ color, fontSize: 14, fontWeight: 700, fontFamily: 'system-ui, sans-serif' }}>
          {label}
        </div>
        <div style={{ color: colors.textMuted, fontSize: 11, fontFamily: 'system-ui, sans-serif', maxWidth: 100 }}>
          {sublabel}
        </div>
      </div>
    </div>
  );
}

function OpenSourceExplainer({ startFrame }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const opacity = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 14, stiffness: 150 } });

  return (
    <div style={{
      opacity, transform: `scale(${scale})`,
      background: colors.bgCard,
      border: `2px solid ${colors.green}`,
      borderRadius: 16, padding: '16px 20px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: colors.green + '22', border: `2px solid ${colors.green}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
        }}>
          🔓
        </div>
        <div style={{ color: colors.green, fontSize: 17, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Open Source = Offene Quelle
        </div>
      </div>
      <TypewriterText
        text="Stell dir vor, McDonald's würde das geheime Rezept für alle veröffentlichen. Das macht Linux: Der gesamte Quellcode ist für JEDEN sichtbar, kostenlos nutzbar und veränderbar!"
        startFrame={startFrame + 10}
        color={colors.text}
        fontSize={14}
      />
    </div>
  );
}

export function LinuxUeberallScene() {
  const frame = useCurrentFrame();

  // Stagger: each bubble appears 25 frames apart
  const bubbleDelay = 20;

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const statOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <Sequence from={0} durationInFrames={544}>
        <Audio src={staticFile('audio/02-mia-linux-ueberall.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={560} durationInFrames={784}>
        <Audio src={staticFile('audio/02-mia-opensource.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={1360} durationInFrames={655}>
        <Audio src={staticFile('audio/02-mia-warum-wichtig.mp3')} startFrom={0} />
      </Sequence>
      {/* Glow background */}
      <div style={{
        position: 'absolute', top: '40%', left: '35%',
        width: 400, height: 400,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${colors.blue}0a 0%, transparent 70%)`,
        transform: 'translate(-50%, -50%)',
      }} />

      {/* Header */}
      <div style={{
        position: 'absolute', top: 20, left: 40,
        opacity: titleOpacity,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: colors.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: colors.bg }}>1</div>
        <span style={{ color: colors.blue, fontSize: 20, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Linux steckt überall — auch wenn du es nicht weißt
        </span>
      </div>

      {/* Big stat */}
      <div style={{
        position: 'absolute', top: 70, right: 60,
        opacity: statOpacity,
        textAlign: 'right',
      }}>
        <div style={{ color: colors.blue, fontSize: 52, fontWeight: 900, fontFamily: 'system-ui, sans-serif', lineHeight: 1 }}>
          96<span style={{ fontSize: 28 }}>%</span>
        </div>
        <div style={{ color: colors.textMuted, fontSize: 13, fontFamily: 'system-ui, sans-serif' }}>
          der Top-Server weltweit
        </div>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', padding: '70px 40px 30px',
        gap: 40,
      }}>
        {/* Left: Bubbles grid */}
        <div style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px 16px',
          alignContent: 'center',
          paddingTop: 20,
        }}>
          {useCases.map((uc, i) => (
            <UseCaseBubble
              key={uc.label}
              {...uc}
              visibleFromFrame={i * bubbleDelay + 40}
            />
          ))}
        </div>

        {/* Right: Avatar + explanations */}
        <div style={{
          width: 340, display: 'flex', flexDirection: 'column',
          gap: 16, alignItems: 'center',
        }}>
          <AvatarCard type="mia" speaking={true} size={110} />

          <div style={{
            background: colors.bgCard,
            border: `2px solid ${colors.green}`,
            borderRadius: 16, padding: '14px 18px',
            opacity: interpolate(frame, [15, 35], [0, 1], { extrapolateRight: 'clamp' }),
          }}>
            <TypewriterText
              text="Linux läuft auf fast allem — du benutzt es jeden Tag ohne es zu wissen! Jedes Mal wenn du eine Webseite öffnest, antwortet wahrscheinlich ein Linux-Server."
              startFrame={20}
              color={colors.text}
              fontSize={14}
            />
          </div>

          {frame >= 180 && (
            <OpenSourceExplainer startFrame={180} />
          )}

          {frame >= 320 && (
            <div style={{
              background: colors.bgPanel,
              border: `1px solid ${colors.border}`,
              borderRadius: 12, padding: '12px 16px',
              opacity: interpolate(frame, [320, 340], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <div style={{ color: colors.yellow, fontSize: 13, fontWeight: 700, fontFamily: 'system-ui, sans-serif', marginBottom: 6 }}>
                🤔 Warum ist das wichtig für dich?
              </div>
              <div style={{ color: colors.textMuted, fontSize: 13, fontFamily: 'system-ui, sans-serif', lineHeight: 1.5 }}>
                Linux-Kenntnisse → Arbeit in der IT, eigene Server, Raspberry Pi Projekte, besser verstehen wie das Internet funktioniert.
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
