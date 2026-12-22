import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { haptic } from '../../theme';
import './DiceRoller.css';

type RollMode = 'normal' | 'advantage';
type D20Mode = 'none' | 'hope' | 'fear' | 'both';
type Outcome = 'hope' | 'fear' | 'critical';

interface RollResult {
  id: number;
  hope: number;
  fear: number;
  advantage: number;
  outcome: Outcome;
}

const ROLL_MS = 750;
const TICK_MS = 60;

const rollDie = (sides: number) => Math.floor(Math.random() * sides) + 1;
const outcomeOf = (hope: number, fear: number): Outcome =>
  hope === fear ? 'critical' : hope > fear ? 'hope' : 'fear';
const outcomeLabel: Record<Outcome, string> = {
  hope: 'with Hope',
  fear: 'with Fear',
  critical: 'Critical Success!',
};

export default function DiceRoller() {
  const [d20Mode, setD20Mode] = useState<D20Mode>('none');
  const [rollMode, setRollMode] = useState<RollMode>('normal');
  const [display, setDisplay] = useState({ hope: 12, fear: 12, advantage: 6 });
  const [result, setResult] = useState<RollResult | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [history, setHistory] = useState<RollResult[]>([]);
  const timers = useRef<number[]>([]);

  const hopeSides = d20Mode === 'hope' || d20Mode === 'both' ? 20 : 12;
  const fearSides = d20Mode === 'fear' || d20Mode === 'both' ? 20 : 12;

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const handleRoll = () => {
    if (isRolling) return;
    setIsRolling(true);
    haptic(10);

    // Shuffle the faces for a moment so the roll feels physical
    const shuffle = window.setInterval(() => {
      setDisplay({ hope: rollDie(hopeSides), fear: rollDie(fearSides), advantage: rollDie(6) });
    }, TICK_MS);

    const done = window.setTimeout(() => {
      clearInterval(shuffle);
      const hope = rollDie(hopeSides);
      const fear = rollDie(fearSides);
      const advantage = rollMode === 'advantage' ? rollDie(6) : 0;
      const outcome = outcomeOf(hope, fear);
      const roll: RollResult = { id: Date.now(), hope, fear, advantage, outcome };

      setDisplay({ hope, fear, advantage: advantage || 6 });
      setResult(roll);
      setHistory((prev) => [roll, ...prev].slice(0, 5));
      setIsRolling(false);
      haptic(outcome === 'critical' ? [30, 60, 30, 60, 80] : 25);
    }, ROLL_MS);

    timers.current.push(done, shuffle);
  };

  // Space or Enter anywhere on the page rolls (handy on desktop)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.code === 'Space' && tag !== 'BUTTON' && tag !== 'INPUT') {
        e.preventDefault();
        handleRoll();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const total = result ? result.hope + result.fear + result.advantage : null;

  return (
    <div className="dice-roller page-shell">
      <Link to="/" className="back-btn">← Character sheet</Link>
      <h1>Hope &amp; Fear Dice</h1>

      <div className="dice-layout">
        <section className="dice-controls" aria-label="Roll options">
          <div className="control-group">
            <h3 id="d20-label">D20 mode</h3>
            <div className="segmented" role="radiogroup" aria-labelledby="d20-label">
              {(['none', 'hope', 'fear', 'both'] as D20Mode[]).map((mode) => (
                <button
                  key={mode}
                  role="radio"
                  aria-checked={d20Mode === mode}
                  className={d20Mode === mode ? 'active' : ''}
                  onClick={() => setD20Mode(mode)}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <h3 id="mode-label">Roll mode</h3>
            <div className="segmented" role="radiogroup" aria-labelledby="mode-label">
              <button
                role="radio"
                aria-checked={rollMode === 'normal'}
                className={rollMode === 'normal' ? 'active' : ''}
                onClick={() => setRollMode('normal')}
              >
                Normal
              </button>
              <button
                role="radio"
                aria-checked={rollMode === 'advantage'}
                className={rollMode === 'advantage' ? 'active' : ''}
                onClick={() => setRollMode('advantage')}
              >
                Advantage +d6
              </button>
            </div>
          </div>
        </section>

        <section className={`dice-stage ${result && !isRolling ? `is-${result.outcome}` : ''}`} aria-label="Dice">
          <div className="dice-container">
            <div className="die-wrap">
              <div className={`die hope-die ${isRolling ? 'rolling' : ''} ${hopeSides === 20 ? 'd20' : 'd12'}`}>
                <span className="die-value">{display.hope}</span>
              </div>
              <span className="die-label">Hope d{hopeSides}</span>
            </div>
            <div className="die-wrap">
              <div className={`die fear-die ${isRolling ? 'rolling' : ''} ${fearSides === 20 ? 'd20' : 'd12'}`}>
                <span className="die-value">{display.fear}</span>
              </div>
              <span className="die-label">Fear d{fearSides}</span>
            </div>
            {rollMode === 'advantage' && (
              <div className="die-wrap">
                <div className={`die advantage-die d6 ${isRolling ? 'rolling' : ''}`}>
                  <span className="die-value">+{display.advantage}</span>
                </div>
                <span className="die-label">Advantage d6</span>
              </div>
            )}
          </div>

          <div className="total-result" aria-live="polite">
            {isRolling ? (
              <span className="total-rolling">Rolling…</span>
            ) : result && total !== null ? (
              <>
                <span key={result.id} className="total-number pop">{total}</span>
                <span className={`outcome-chip ${result.outcome}`}>{outcomeLabel[result.outcome]}</span>
                {result.advantage > 0 && (
                  <span className="breakdown">
                    {result.hope} + {result.fear} + {result.advantage}
                  </span>
                )}
              </>
            ) : (
              <span className="total-hint">Tap roll, or press Space</span>
            )}
          </div>

          <button className="roll-btn" onClick={handleRoll} disabled={isRolling}>
            {isRolling ? 'Rolling…' : result ? 'Roll again' : 'Roll dice'}
          </button>
        </section>
      </div>

      {history.length > 0 && (
        <section className="roll-history" aria-label="Last rolls">
          <h3>Last rolls</h3>
          <ul>
            {history.map((r) => (
              <li key={r.id} className={`history-entry ${r.outcome}`}>
                <span className="hope-result">{r.hope}</span>
                <span className="sep">+</span>
                <span className="fear-result">{r.fear}</span>
                {r.advantage > 0 && <span className="advantage-result">+{r.advantage}</span>}
                <span className="history-total">= {r.hope + r.fear + r.advantage}</span>
                <span className={`outcome-chip small ${r.outcome}`}>
                  {r.outcome === 'critical' ? 'Critical' : r.outcome === 'hope' ? 'Hope' : 'Fear'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {result?.outcome === 'critical' && !isRolling && (
        <div key={result.id} className="critical-burst" aria-hidden="true">
          <span>CRITICAL!</span>
        </div>
      )}
    </div>
  );
}
