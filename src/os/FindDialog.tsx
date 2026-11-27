"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { desktopApps, getApp } from "@/apps/registry";
import { projectAppId } from "@/apps/projectApps";
import { buildSearchIndex, search, type SearchEntry } from "@/lib/search";
import { useShell } from "@/store/shell";
import { useWindows } from "@/store/windows";
import styles from "./FindDialog.module.css";

const index = buildSearchIndex(desktopApps, projectAppId);

function EntryIcon({ entry }: { entry: SearchEntry }) {
  const Icon = getApp(entry.target)?.icon;
  return Icon ? <Icon className={styles.icon} /> : null;
}

/** Ctrl/Cmd+K finder for apps, projects and skills. */
export function FindDialog() {
  const setFindOpen = useShell((s) => s.setFindOpen);
  const open = useWindows((s) => s.open);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const hits = useMemo(() => search(index, query), [query]);

  // Focus the input on open; give focus back to whatever had it when closing.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => {
      if (previous?.isConnected) previous.focus();
    };
  }, []);

  const close = () => setFindOpen(false);

  const choose = (entry: SearchEntry | undefined) => {
    if (!entry) return;
    const app = getApp(entry.target);
    close();
    if (app) open(app.id, app.defaultSize);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(hits.length - 1, a + 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (e.key === "Enter") choose(hits[active]);
    else if (e.key === "Escape") close();
    else return;
    e.preventDefault();
  };

  const optionId = (i: number) => `${listId}-opt-${i}`;

  return (
    <div
      className={styles.backdrop}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className={`bevel-raised ${styles.dialog}`} role="dialog" aria-modal="true" aria-labelledby={`${listId}-title`}>
        <div className={styles.titlebar}>
          <h2 id={`${listId}-title`} className={styles.title}>
            Find anything
          </h2>
          <button type="button" className={`bevel-raised ${styles.ctrl}`} aria-label="Close Find" onClick={close}>
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className={styles.body}>
          <input
            ref={inputRef}
            className={`bevel-sunken ${styles.input}`}
            placeholder="Type an app, project or skill…"
            autoComplete="off"
            spellCheck={false}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={hits[active] ? optionId(active) : undefined}
            aria-label="Search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
          />
          <ul id={listId} className={styles.results} role="listbox" aria-label="Results">
            {hits.map((h, i) => (
              <li
                key={h.key}
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                className={`${styles.option}${i === active ? ` ${styles.active}` : ""}`}
                onPointerMove={() => setActive(i)}
                onClick={() => choose(h)}
              >
                <EntryIcon entry={h} />
                <span className={styles.name}>{h.name}</span>
                <span className={styles.kind}>{h.kind}</span>
              </li>
            ))}
          </ul>
          {hits.length === 0 && <p className={styles.empty}>No matches.</p>}
        </div>
      </div>
    </div>
  );
}
