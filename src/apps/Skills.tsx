"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { skills } from "@/content/content";
import styles from "./Skills.module.css";

const groups = Object.keys(skills);

/** "System Properties" style tabs, one per skill group. Grouped lists, no levels. */
export function Skills() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const select = (index: number) => {
    const next = (index + groups.length) % groups.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") select(active + 1);
    else if (e.key === "ArrowLeft") select(active - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(groups.length - 1);
    else return;
    e.preventDefault();
  };

  const group = groups[active];

  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Skill groups">
        {groups.map((g, i) => (
          <button
            key={g}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`bevel-raised ${styles.tab}`}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            {g}
          </button>
        ))}
      </div>
      <div
        className={`bevel-raised ${styles.panel}`}
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
      >
        <ul className={styles.list}>
          {skills[group].map((s) => (
            <li key={s} className={`bevel-sunken ${styles.item}`}>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
