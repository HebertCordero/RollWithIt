import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { actionRules, categoryLabels, type ActionCategory, type ActionRule } from './actionRules';
import './ActionScreen.css';

type Filter = 'all' | ActionCategory;

const filters: Filter[] = ['all', 'rolls', 'teamwork', 'combat', 'downtime'];

function matches(rule: ActionRule, query: string) {
  if (!query) return true;
  const haystack = [
    rule.title,
    rule.summary,
    rule.tip ?? '',
    ...rule.blocks.flatMap((b) => [b.heading ?? '', b.text ?? '', ...(b.items ?? []), ...(b.table ?? []).flat()]),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export default function ActionScreen() {
  const [active, setActive] = useState<ActionRule | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(
    () => actionRules.filter((r) => (filter === 'all' || r.category === filter) && matches(r, query.trim())),
    [filter, query]
  );

  // Close the sheet with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null);
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active]);

  return (
    <div className="action-screen page-shell">
      <Link to="/" className="back-btn">← Character sheet</Link>
      <div className="action-header">
        <h1>Actions &amp; Rules</h1>
        <p className="subtitle">Quick answers for the table</p>
      </div>

      {/* Core loop at a glance */}
      <section className="quick-reference" aria-labelledby="core-h">
        <h2 id="core-h">The core roll</h2>
        <div className="reference-grid">
          <div className="reference-item">
            <h3>Duality Dice</h3>
            <p>Roll 2d12 + trait. Meet the Difficulty to succeed.</p>
          </div>
          <div className="reference-item hope">
            <h3>Hope higher</h3>
            <p>You gain 1 Hope (max 6).</p>
          </div>
          <div className="reference-item fear">
            <h3>Fear higher</h3>
            <p>The GM gains 1 Fear.</p>
          </div>
          <div className="reference-item crit">
            <h3>Dice match</h3>
            <p>Critical: success + 1 Hope + clear 1 Stress.</p>
          </div>
        </div>
      </section>

      <div className="action-toolbar">
        <label className="action-search">
          <span className="sr-only">Search rules</span>
          <input
            type="search"
            placeholder="Search rules, e.g. armor, rest, advantage"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="action-categories" role="tablist" aria-label="Rule categories">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : categoryLabels[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="action-grid">
        {visible.map((rule, i) => (
          <button
            key={rule.id}
            className={`action-btn tone-${rule.category}`}
            style={{ animationDelay: `${i * 30}ms` }}
            onClick={() => setActive(rule)}
          >
            <span className="action-btn__icon" aria-hidden="true">{rule.icon}</span>
            <span className="action-btn__text">
              <span className="action-btn__title">{rule.title}</span>
              <span className="action-btn__summary">{rule.summary}</span>
            </span>
          </button>
        ))}
        {visible.length === 0 && <p className="action-empty">No rules match “{query}”.</p>}
      </div>

      <p className="srd-credit">
        Summarized from the Daggerheart System Reference Document. Daggerheart is © Critical Role, used under the
        Darrington Press Community Gaming License.
      </p>

      {active && (
        <div className="action-modal" onClick={() => setActive(null)}>
          <div
            className={`modal-content tone-${active.category}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="action-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="modal-grabber" aria-hidden="true" />
            <p className="modal-kicker">{categoryLabels[active.category]}</p>
            <h2 id="action-modal-title">
              <span aria-hidden="true">{active.icon}</span> {active.title}
            </h2>

            <div className="modal-rules">
              {active.blocks.map((block, i) => (
                <section key={i} className="rule-block">
                  {block.heading && <h3>{block.heading}</h3>}
                  {block.text && <p>{block.text}</p>}
                  {block.items && (
                    <ul>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {block.table && (
                    <dl className="rule-table">
                      {block.table.map(([k, v]) => (
                        <div key={k + v}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}
              {active.tip && <p className="rule-tip">💡 {active.tip}</p>}
            </div>

            <button className="modal-close" onClick={() => setActive(null)} autoFocus>
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
