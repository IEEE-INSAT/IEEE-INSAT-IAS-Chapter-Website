'use client';

import { useState } from 'react';
import { Award } from 'lucide-react';
import styles from '@/app/awards/awards.module.scss';

const SCOPES = ['All', 'IEEE IAS Global', 'IEEE Region 8', 'Tunisia Section'];

export default function AwardsLedger({ awards }) {
  const [selectedScope, setSelectedScope] = useState('All');

  const filtered =
    selectedScope === 'All'
      ? awards
      : awards.filter((item) => item.scope === selectedScope);

  return (
    <section className={styles.section} aria-label="Chapter awards archive">
      <div className="container">
        <div className={styles.toolbar}>
          <div className={styles.filterGroup} role="tablist" aria-label="Filter awards by scope">
            {SCOPES.map((scope) => {
              const active = selectedScope === scope;
              return (
                <button
                  key={scope}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedScope(scope)}
                  className={`${styles.filterBtn} ${active ? styles.filterActive : ''}`}
                >
                  {scope}
                </button>
              );
            })}
          </div>
          <span className={styles.count}>
            {filtered.length} {filtered.length === 1 ? 'award' : 'awards'}
          </span>
        </div>

        <ol className={styles.ledger}>
          {filtered.map((item) => (
            <li key={item.id} className={styles.row}>
              <span className={styles.year}>{item.year}</span>
              <div className={styles.body}>
                <h2 className={styles.awardTitle}>{item.title}</h2>
                <p className={styles.detail}>{item.detail}</p>
              </div>
              <span className={styles.scope}>
                <Award size={14} aria-hidden="true" />
                {item.scope}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
