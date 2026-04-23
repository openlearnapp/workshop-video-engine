import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile, Sequence } from 'remotion';
import { colors } from '../../../design/tokens.js';
import { AvatarCard } from '../components/Avatar.jsx';
import { TypewriterText } from '../components/SpeechBubble.jsx';
import { TerminalWindow } from '../components/TerminalWindow.jsx';

function BrowserMockup({ url, startFrame }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 14, stiffness: 150 } });
  const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{
      opacity, transform: `scale(${scale})`,
      background: '#1c1c1e',
      border: `1px solid ${colors.border}`,
      borderRadius: 12, overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    }}>
      {/* Browser bar */}
      <div style={{
        height: 38, background: '#2c2c2e',
        display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8,
        borderBottom: `1px solid ${colors.border}`,
      }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28ca42' }} />
        </div>
        <div style={{
          flex: 1, background: '#1c1c1e', borderRadius: 6,
          padding: '4px 12px', fontSize: 12, color: colors.textMuted,
          fontFamily: 'system-ui, sans-serif',
        }}>
          🔒 {url}
        </div>
      </div>
      {/* Terminal in browser */}
      <div style={{ padding: '12px', background: '#0d0d0d', minHeight: 120 }}>
        <TerminalWindow
          startFrame={startFrame + 20}
          width={400}
          commands={[
            { q: 'uname -s', a: 'Linux' },
            { q: 'echo "Ich nutze Linux!"', a: 'Ich nutze Linux!' },
          ]}
        />
      </div>
    </div>
  );
}

const installMethods = [
  {
    icon: '🌐', title: 'Direkt im Browser', detail: 'webminal.org',
    color: colors.blue, desc: 'Kein Download, kein Risiko. Einfach aufmachen und loslegen!', recommended: true,
    startFrame: 60,
  },
  {
    icon: '🪟', title: 'Windows (WSL)', detail: 'wsl --install',
    color: colors.purple, desc: 'Linux direkt in Windows installieren. Nur 1 Befehl nötig!',
    startFrame: 120,
  },
  {
    icon: '🍎', title: 'Mac Terminal', detail: 'Terminal App',
    color: colors.textMuted, desc: 'macOS ist Linux sehr ähnlich. Fast alle Befehle funktionieren!',
    startFrame: 180,
  },
];

function MethodCard({ method }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - method.startFrame);

  const scale = spring({ frame: localFrame, fps: 30, config: { damping: 12, stiffness: 200 } });

  return (
    <div style={{
      opacity: scale > 0.01 ? 1 : 0,
      transform: `scale(${scale})`,
      background: method.color + '12',
      border: `2px solid ${method.recommended ? method.color : colors.border}`,
      borderRadius: 14, padding: '14px 16px',
      position: 'relative',
    }}>
      {method.recommended && (
        <div style={{
          position: 'absolute', top: -10, right: 12,
          background: colors.green, color: colors.bg,
          borderRadius: 10, padding: '2px 10px',
          fontSize: 11, fontWeight: 700, fontFamily: 'system-ui, sans-serif',
        }}>
          ⭐ Empfohlen
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <span style={{ fontSize: 26 }}>{method.icon}</span>
        <div>
          <div style={{ color: method.color, fontSize: 15, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
            {method.title}
          </div>
          <code style={{ color: colors.green, fontSize: 12, fontFamily: 'monospace', background: colors.bgPanel, padding: '1px 6px', borderRadius: 4 }}>
            {method.detail}
          </code>
        </div>
      </div>
      <div style={{ color: colors.textMuted, fontSize: 12, fontFamily: 'system-ui, sans-serif', lineHeight: 1.5 }}>
        {method.desc}
      </div>
    </div>
  );
}

export function LinuxProbierenScene() {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <Sequence from={0} durationInFrames={398}>
        <Audio src={staticFile('audio/03-mia-intro.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={420} durationInFrames={547}>
        <Audio src={staticFile('audio/03-mia-webminal.mp3')} startFrom={0} />
      </Sequence>
      <div style={{
        position: 'absolute', top: 20, left: 40,
        opacity: titleOpacity,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: colors.purple, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: colors.bg }}>2</div>
        <span style={{ color: colors.purple, fontSize: 20, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Linux sofort ausprobieren — kein Download nötig!
        </span>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', padding: '70px 40px 30px',
        gap: 32,
      }}>
        {/* Left */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {installMethods.map((m, i) => (
              <MethodCard key={i} method={m} />
            ))}
          </div>

          {frame >= 250 && (
            <div style={{
              opacity: interpolate(frame, [250, 270], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <TerminalWindow
                startFrame={260}
                width={500}
                commands={[
                  { q: 'uname -s', a: 'Linux' },
                  { q: 'uname -r', a: '5.15.0-91-generic' },
                  { q: 'cat /etc/os-release | head -3', a: 'NAME="Ubuntu"\nVERSION="22.04.3 LTS"\nID=ubuntu' },
                ]}
              />
            </div>
          )}
        </div>

        {/* Right: Avatar */}
        <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
          <AvatarCard type="mia" speaking={true} size={110} />

          <div style={{
            background: colors.bgCard,
            border: `2px solid ${colors.purple}`,
            borderRadius: 16, padding: '14px 18px',
            opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
          }}>
            <TypewriterText
              text="Du brauchst NICHTS zu installieren um Linux auszuprobieren! Ich zeige dir 3 Wege — der einfachste dauert 10 Sekunden."
              startFrame={15}
              color={colors.text}
              fontSize={14}
            />
          </div>

          {frame >= 200 && (
            <div style={{
              background: colors.blue + '12',
              border: `2px solid ${colors.blue}`,
              borderRadius: 12, padding: '12px 16px',
              opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <TypewriterText
                text="Öffne webminal.org in deinem Browser — fertig! Du hast jetzt ein echtes Linux-System direkt im Browser. Kein Risiko, kein Download."
                startFrame={210}
                color={colors.text}
                fontSize={13}
              />
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
}
