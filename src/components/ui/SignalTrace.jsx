import styles from './SignalTrace.module.scss';

// Flat line → IAS damped sinusoid (big peak, trough, small peak) → flat line.
// `at` is the pulse position across the width (0–1), `amp` its height in viewBox units.
function buildWave(at = 0.5, amp = 18) {
  const x = 1260 * at - 70;
  const y = 20;
  const a = amp;
  return (
    `M0 ${y} H${x} ` +
    `C${x + 12} ${y} ${x + 18} ${y - a} ${x + 32} ${y - a} ` +
    `C${x + 46} ${y - a} ${x + 50} ${y} ${x + 60} ${y} ` +
    `C${x + 70} ${y} ${x + 74} ${y + a * 0.9} ${x + 86} ${y + a * 0.9} ` +
    `C${x + 97} ${y + a * 0.9} ${x + 101} ${y} ${x + 108} ${y} ` +
    `C${x + 114} ${y} ${x + 118} ${y - a * 0.45} ${x + 125} ${y - a * 0.45} ` +
    `C${x + 132} ${y - a * 0.45} ${x + 134} ${y} ${x + 140} ${y} H1260`
  );
}

/**
 * Oscilloscope-style sweep of the IAS waveform: the trace draws itself from the left,
 * then is erased from the left, and starts again.
 *
 * The curve is painted once. The sweep is a moving window made of two clipping
 * layers that slide with CSS transforms (each with a counter-moving child so the
 * curve itself stays put), so the compositor animates it with no repaint and no
 * JavaScript. Off-screen it is paused by components/AnimationGate. Static under
 * reduced motion.
 */
export default function SignalTrace({ at = 0.5, amp = 18, tone = 'bright', period = 2.8, className = '' }) {
  const d = buildWave(at, amp);
  // draw 44% of the cycle, erase 44%, rest 12% (≈ the former 0.35 s pause)
  const style = { '--cycle': `${(period / 0.88).toFixed(2)}s` };
  const curve = (children) => (
    <svg className={styles.svg} viewBox="0 0 1260 40" preserveAspectRatio="none">
      {children}
    </svg>
  );

  return (
    <div className={`${styles.trace} ${styles[tone] || ''} ${className}`} style={style} aria-hidden="true">
      {curve(<path d={d} className={styles.rail} />)}
      <div className={styles.tail}>
        <div className={styles.tailInner}>
          <div className={styles.head}>
            <div className={styles.headInner}>
              {curve(
                <>
                  <path d={d} className={styles.glow} />
                  <path d={d} className={styles.line} />
                </>,
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
