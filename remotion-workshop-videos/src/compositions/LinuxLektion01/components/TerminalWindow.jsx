import { useCurrentFrame, interpolate } from 'remotion';
import { colors } from '../../../design/tokens.js';

export function TerminalWindow({ commands = [], startFrame = 0, width = 580 }) {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - startFrame);

  const slideY = interpolate(localFrame, [0, 20], [30, 0], { extrapolateRight: 'clamp' });
  const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  const framesPerCommand = 80;
  const visibleCommands = Math.min(
    Math.floor(localFrame / framesPerCommand) + 1,
    commands.length
  );

  return (
    <div style={{
      opacity,
      transform: `translateY(${slideY}px)`,
      width,
      background: '#0d0d0d',
      border: `1px solid ${colors.border}`,
      borderRadius: 12,
      overflow: 'hidden',
      fontFamily: "'SF Mono', 'Fira Code', monospace",
      boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
    }}>
      {/* Title bar */}
      <div style={{
        height: 36,
        background: '#1c1c1e',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 8,
        borderBottom: `1px solid ${colors.border}`,
      }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca42' }} />
        <span style={{ color: colors.textMuted, fontSize: 12, marginLeft: 8 }}>bash</span>
      </div>

      {/* Terminal content */}
      <div style={{ padding: '16px 20px', minHeight: 120 }}>
        {commands.slice(0, visibleCommands).map((cmd, i) => {
          const cmdStart = i * framesPerCommand;
          const cmdLocal = Math.max(0, localFrame - cmdStart);
          const cmdChars = Math.floor(cmdLocal * 2);
          const answerDelay = 30;
          const answerStart = cmdStart + answerDelay;
          const answerLocal = Math.max(0, localFrame - answerStart);
          const answerChars = Math.floor(answerLocal * 3);
          const isLastCommand = i === visibleCommands - 1;

          return (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: colors.green, fontSize: 14 }}>❯</span>
                <span style={{ color: colors.text, fontSize: 15 }}>
                  {cmd.q.slice(0, cmdChars)}
                  {cmdChars < cmd.q.length && isLastCommand && (
                    <span style={{
                      display: 'inline-block', width: 8, height: 16,
                      background: colors.text, marginLeft: 1,
                      opacity: Math.round(frame / 8) % 2,
                      verticalAlign: 'text-bottom',
                    }} />
                  )}
                </span>
              </div>
              {cmdLocal > answerDelay && cmd.a && (
                <div style={{
                  marginTop: 4,
                  paddingLeft: 20,
                  color: colors.textMuted,
                  fontSize: 13,
                  lineHeight: 1.5,
                }}>
                  {cmd.a.slice(0, answerChars)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
