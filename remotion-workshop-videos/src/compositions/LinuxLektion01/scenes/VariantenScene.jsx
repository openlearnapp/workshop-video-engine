import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile, Sequence } from 'remotion';
import { colors } from '../../../design/tokens.js';
import { AvatarCard } from '../components/Avatar.jsx';
import { TypewriterText } from '../components/SpeechBubble.jsx';

const distros = [
  {
    name: 'Ubuntu', icon: '🟠', color: '#e95420',
    for: 'Anfänger', desc: 'Die beliebteste Variante. Wie Windows — einfach zu installieren, riesige Community, überall Hilfe verfügbar.',
    tip: 'Empfohlen für Einsteiger!'
  },
  {
    name: 'Debian', icon: '🔴', color: '#d70a53',
    for: 'Server', desc: 'Extrem stabil. Ändert sich kaum — perfekt für Server, die 24/7 laufen müssen.',
    tip: 'Ubuntu basiert auf Debian'
  },
  {
    name: 'Raspberry Pi OS', icon: '🍓', color: colors.red,
    for: 'Mini-Computer', desc: 'Extra für den Raspberry Pi gemacht. Klein, schnell, sparsam. Perfekt für Bastelprojekte.',
    tip: 'Für den 35€ Mini-PC'
  },
  {
    name: 'Kali Linux', icon: '🐉', color: colors.purple,
    for: 'Sicherheits-Profis', desc: 'Speziell für Sicherheitsforschung. Kommt mit Hunderten von Hacking-Tools vorinstalliert.',
    tip: 'Erst Grundlagen lernen!'
  },
];

function MotorCarMetaphor({ showProgress }) {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.08) * 0.02 + 1;

  return (
    <div style={{
      opacity: interpolate(showProgress, [0, 0.2], [0, 1]),
      transform: `scale(${interpolate(showProgress, [0, 0.3], [0.8, 1])})`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
    }}>
      {/* Motor (kernel) */}
      <div style={{
        background: colors.blue + '15',
        border: `3px solid ${colors.blue}`,
        borderRadius: 12, padding: '12px 20px',
        textAlign: 'center',
        boxShadow: `0 0 ${16 * pulse}px ${colors.blue}44`,
        transform: `scale(${pulse})`,
      }}>
        <div style={{ fontSize: 28 }}>⚙️</div>
        <div style={{ color: colors.blue, fontSize: 14, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Linux-Kern (Kernel)
        </div>
        <div style={{ color: colors.textMuted, fontSize: 11, fontFamily: 'system-ui, sans-serif' }}>
          = der Motor
        </div>
      </div>

      {/* Arrow down */}
      <div style={{ color: colors.textMuted, fontSize: 20 }}>⬇️</div>

      {/* Cars (distros) */}
      <div style={{ display: 'flex', gap: 12 }}>
        {['🚗 Ubuntu', '🚙 Debian', '🛻 Kali'].map((car, i) => (
          <div key={i} style={{
            opacity: showProgress > 0.4 + i * 0.15 ? 1 : 0,
            background: colors.bgPanel,
            border: `1px solid ${colors.border}`,
            borderRadius: 10, padding: '8px 12px',
            textAlign: 'center',
            fontSize: 13,
            color: colors.textMuted,
            fontFamily: 'system-ui, sans-serif',
            transform: `translateY(${showProgress > 0.5 ? 0 : 10}px)`,
            transition: 'all 0.3s',
          }}>
            {car}
          </div>
        ))}
      </div>

      <div style={{
        opacity: showProgress > 0.8 ? 1 : 0,
        color: colors.textMuted, fontSize: 12,
        fontFamily: 'system-ui, sans-serif', textAlign: 'center',
        maxWidth: 260,
      }}>
        Gleicher Motor — verschiedene Autos drumherum
      </div>
    </div>
  );
}

function DistroCard({ distro, visibleFromFrame }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - visibleFromFrame);

  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 14, stiffness: 180 } });

  return (
    <div style={{
      opacity: scale > 0.01 ? 1 : 0,
      transform: `scale(${scale})`,
      background: distro.color + '12',
      border: `2px solid ${distro.color}`,
      borderRadius: 14, padding: '14px 16px',
      flex: 1,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: 24 }}>{distro.icon}</span>
        <div>
          <div style={{ color: distro.color, fontSize: 16, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
            {distro.name}
          </div>
          <div style={{ color: colors.textMuted, fontSize: 11, fontFamily: 'system-ui, sans-serif' }}>
            Für: {distro.for}
          </div>
        </div>
      </div>
      <div style={{ color: colors.text, fontSize: 12, fontFamily: 'system-ui, sans-serif', lineHeight: 1.5 }}>
        {distro.desc}
      </div>
      <div style={{
        marginTop: 8,
        background: distro.color + '22',
        borderRadius: 6, padding: '4px 8px',
        color: distro.color, fontSize: 11, fontWeight: 700,
        fontFamily: 'system-ui, sans-serif',
        display: 'inline-block',
      }}>
        💡 {distro.tip}
      </div>
    </div>
  );
}

export function VariantenScene() {
  const frame = useCurrentFrame();

  const metaphorProgress = interpolate(frame, [60, 220], [0, 1], { extrapolateRight: 'clamp' });
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <Sequence from={0} durationInFrames={578}>
        <Audio src={staticFile('audio/04-sam-varianten-intro.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={600} durationInFrames={570}>
        <Audio src={staticFile('audio/04-sam-alle-varianten.mp3')} startFrom={0} />
      </Sequence>
      <div style={{
        position: 'absolute', top: 20, left: 40,
        opacity: titleOpacity,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: colors.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: colors.bg }}>3</div>
        <span style={{ color: colors.orange, fontSize: 20, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Linux-Varianten — für jeden etwas dabei
        </span>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', padding: '70px 40px 30px',
        gap: 40,
      }}>
        {/* Left: Metaphor + Distro cards */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Motor metaphor */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <MotorCarMetaphor showProgress={metaphorProgress} />
          </div>

          {/* Distro cards grid */}
          {frame >= 200 && (
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: 12,
              opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              {distros.map((d, i) => (
                <DistroCard key={d.name} distro={d} visibleFromFrame={200 + i * 30} />
              ))}
            </div>
          )}
        </div>

        {/* Right: Avatar + text */}
        <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
          <AvatarCard type="sam" speaking={true} size={110} />

          <div style={{
            background: colors.bgCard,
            border: `2px solid ${colors.orange}`,
            borderRadius: 16, padding: '14px 18px',
            opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
          }}>
            <TypewriterText
              text="Linux gibt es in verschiedenen Geschmacksrichtungen — man nennt sie Distributionen oder kurz: Distros. Stell dir vor, der Linux-Kern ist wie ein Motor..."
              startFrame={15}
              color={colors.text}
              fontSize={14}
            />
          </div>

          {frame >= 300 && (
            <div style={{
              background: colors.green + '12',
              border: `2px solid ${colors.green}`,
              borderRadius: 14, padding: '14px 16px',
              opacity: interpolate(frame, [300, 320], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <div style={{ color: colors.green, fontSize: 14, fontWeight: 800, fontFamily: 'system-ui, sans-serif', marginBottom: 6 }}>
                ✅ Wichtig zu wissen
              </div>
              <div style={{ color: colors.text, fontSize: 13, fontFamily: 'system-ui, sans-serif', lineHeight: 1.5 }}>
                Die Befehle, die du in diesem Kurs lernst, funktionieren auf <strong style={{ color: colors.green }}>allen</strong> Linux-Varianten. Einmal lernen — überall anwenden!
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
