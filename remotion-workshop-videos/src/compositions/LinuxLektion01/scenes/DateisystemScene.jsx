import { useCurrentFrame, interpolate, spring, AbsoluteFill, Audio, staticFile, Sequence } from 'remotion';
import { colors } from '../../../design/tokens.js';
import { AvatarCard } from '../components/Avatar.jsx';
import { TypewriterText } from '../components/SpeechBubble.jsx';
import { TerminalWindow } from '../components/TerminalWindow.jsx';

const folders = [
  { path: '/', label: 'Wurzel (Root)', icon: '🌳', color: colors.blue, desc: 'Der Startpunkt von allem', x: 240, y: 40, isRoot: true },
  { path: '/home', label: 'Dein Zimmer', icon: '🏠', color: colors.green, desc: 'Deine persönlichen Dateien', x: 80, y: 130, parent: '/' },
  { path: '/etc', label: 'Einstellungen', icon: '⚙️', color: colors.orange, desc: 'Systemkonfiguration', x: 220, y: 130, parent: '/' },
  { path: '/bin', label: 'Programme', icon: '📦', color: colors.purple, desc: 'Befehle wie ls, cd', x: 360, y: 130, parent: '/' },
  { path: '/tmp', label: 'Temp', icon: '🗑️', color: colors.yellow, desc: 'Wird beim Neustart gelöscht', x: 120, y: 220, parent: '/etc' },
  { path: '/dev', label: 'Geräte', icon: '🔌', color: colors.red, desc: 'Hardware als Dateien', x: 300, y: 220, parent: '/bin' },
];

function FileTree({ visibleCount, highlightPath }) {
  return (
    <svg viewBox="0 0 480 280" style={{ width: 480, height: 280 }}>
      {/* Connection lines */}
      {folders.slice(1).map((folder, i) => {
        const parent = folders.find(f => f.path === folder.parent);
        if (!parent || i + 1 >= visibleCount) return null;
        return (
          <line
            key={folder.path}
            x1={parent.x} y1={parent.y + 20}
            x2={folder.x} y2={folder.y - 10}
            stroke={colors.border} strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        );
      })}

      {/* Folder nodes */}
      {folders.slice(0, visibleCount).map((folder) => {
        const isHighlighted = highlightPath === folder.path;
        const scale = isHighlighted ? 1.15 : 1;

        return (
          <g key={folder.path} transform={`translate(${folder.x}, ${folder.y}) scale(${scale})`}>
            <rect
              x="-40" y="-18" width="80" height="36" rx="8"
              fill={folder.color + (isHighlighted ? '30' : '15')}
              stroke={folder.color}
              strokeWidth={isHighlighted ? 2.5 : 1.5}
            />
            {isHighlighted && (
              <rect x="-44" y="-22" width="88" height="44" rx="10"
                fill="none" stroke={folder.color} strokeWidth="1" opacity="0.4" />
            )}
            <text x="0" y="-4" textAnchor="middle" fontSize="14">{folder.icon}</text>
            <text x="0" y="12" textAnchor="middle" fontSize="9" fill={folder.color} fontWeight="600">
              {folder.path}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function DateisystemScene() {
  const frame = useCurrentFrame();

  const folderRevealRate = interpolate(frame, [30, 180], [1, 6], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const visibleFolders = Math.floor(folderRevealRate);

  const highlightIndex = frame >= 200
    ? Math.min(Math.floor((frame - 200) / 70), folders.length - 1)
    : -1;
  const highlightPath = highlightIndex >= 0 ? folders[highlightIndex].path : null;

  const activeFolder = highlightIndex >= 0 ? folders[highlightIndex] : null;

  const terminalStart = 1040;
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      <Sequence from={0} durationInFrames={578}>
        <Audio src={staticFile('audio/05-lin-dateisystem-intro.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={600} durationInFrames={416}>
        <Audio src={staticFile('audio/05-lin-tilde.mp3')} startFrom={0} />
      </Sequence>
      <Sequence from={1040} durationInFrames={330}>
        <Audio src={staticFile('audio/05-lin-erster-befehl.mp3')} startFrom={0} />
      </Sequence>
      <div style={{
        position: 'absolute', top: 20, left: 40,
        opacity: titleOpacity,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: colors.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: colors.bg }}>4</div>
        <span style={{ color: colors.green, fontSize: 20, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
          Das Dateisystem — alles hat seinen Platz
        </span>
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', padding: '70px 40px 30px',
        gap: 32,
      }}>
        {/* Left: Tree + Terminal */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'center' }}>
          {/* File tree */}
          {frame < terminalStart && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <FileTree visibleCount={visibleFolders} highlightPath={highlightPath} />
            </div>
          )}

          {/* Active folder explanation */}
          {activeFolder && frame < terminalStart && (
            <div style={{
              opacity: interpolate(frame, [200 + highlightIndex * 70, 200 + highlightIndex * 70 + 20], [0, 1], { extrapolateRight: 'clamp' }),
              background: activeFolder.color + '12',
              border: `2px solid ${activeFolder.color}`,
              borderRadius: 14, padding: '12px 18px',
              display: 'flex', gap: 14, alignItems: 'center',
            }}>
              <span style={{ fontSize: 28 }}>{activeFolder.icon}</span>
              <div>
                <div style={{ color: activeFolder.color, fontSize: 16, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }}>
                  {activeFolder.path} — {activeFolder.label}
                </div>
                <div style={{ color: colors.textMuted, fontSize: 13, fontFamily: 'system-ui, sans-serif' }}>
                  {activeFolder.desc}
                </div>
              </div>
            </div>
          )}

          {/* Terminal demo */}
          {frame >= terminalStart && (
            <div style={{
              opacity: interpolate(frame, [terminalStart, terminalStart + 20], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <TerminalWindow
                startFrame={terminalStart}
                width={560}
                commands={[
                  { q: 'ls /', a: 'bin  boot  dev  etc  home  lib  media  mnt  opt  proc  root  tmp  usr  var' },
                  { q: 'echo $HOME', a: '/home/linux-nutzer' },
                  { q: 'ls /etc | head -5', a: 'apt  bash.bashrc  crontab  fstab  group' },
                ]}
              />
            </div>
          )}
        </div>

        {/* Right: Avatar + text */}
        <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
          <AvatarCard type="lin" speaking={true} size={110} />

          <div style={{
            background: colors.bgCard,
            border: `2px solid ${colors.green}`,
            borderRadius: 16, padding: '14px 18px',
            opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
          }}>
            <TypewriterText
              text="In Linux sind alle Dateien wie ein Baum organisiert. Ganz oben ist der Stamm — man nennt ihn slash (/) oder Root. Von dort geht alles los!"
              startFrame={15}
              color={colors.text}
              fontSize={14}
            />
          </div>

          {frame >= 200 && (
            <div style={{
              background: colors.bgPanel,
              border: `1px solid ${colors.border}`,
              borderRadius: 12, padding: '12px 16px',
              opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <div style={{ color: colors.yellow, fontSize: 13, fontWeight: 700, fontFamily: 'system-ui, sans-serif', marginBottom: 6 }}>
                🏠 Dein persönlicher Ordner
              </div>
              <div style={{ color: colors.textMuted, fontSize: 13, fontFamily: 'system-ui, sans-serif', lineHeight: 1.5 }}>
                Das <span style={{ color: colors.green, fontFamily: 'monospace' }}>~</span> Zeichen (Tilde) ist eine Abkürzung für deinen Home-Ordner. Statt{' '}
                <span style={{ color: colors.blue, fontFamily: 'monospace' }}>/home/dein-name</span>{' '}
                schreibst du einfach <span style={{ color: colors.green, fontFamily: 'monospace' }}>~</span>
              </div>
            </div>
          )}

          {frame >= terminalStart && (
            <div style={{
              background: colors.blue + '12',
              border: `2px solid ${colors.blue}`,
              borderRadius: 14, padding: '12px 16px',
              opacity: interpolate(frame, [terminalStart, terminalStart + 20], [0, 1], { extrapolateRight: 'clamp' }),
            }}>
              <TypewriterText
                text="Probier ls / im Terminal aus — du siehst alle Ordner ganz oben im Baum. Das ist dein erster echter Linux-Befehl!"
                startFrame={terminalStart + 10}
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
