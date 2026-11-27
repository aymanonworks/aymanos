"use client";

import { useRef } from "react";
import { getApp } from "@/apps/registry";
import { useShell } from "@/store/shell";
import { topVisibleId, useWindows } from "@/store/windows";
import { Clock } from "./Clock";
import { StartLogo } from "./icons";
import { StartMenu } from "./StartMenu";
import styles from "./Taskbar.module.css";

const MENU_ID = "start-menu";

export function Taskbar() {
  const order = useWindows((s) => s.order);
  const windows = useWindows((s) => s.windows);
  const toggle = useWindows((s) => s.toggleFromTaskbar);
  const startOpen = useShell((s) => s.startOpen);
  const setStartOpen = useShell((s) => s.setStartOpen);
  const setFindOpen = useShell((s) => s.setFindOpen);
  const startRef = useRef<HTMLButtonElement>(null);
  const activeId = topVisibleId(windows);

  return (
    <>
      <footer className={`bevel-raised ${styles.bar}`}>
        <button
          ref={startRef}
          type="button"
          className={`bevel-raised btn ${styles.start}${startOpen ? " is-pressed" : ""}`}
          aria-haspopup="menu"
          aria-expanded={startOpen}
          aria-controls={startOpen ? MENU_ID : undefined}
          onClick={() => setStartOpen(!startOpen)}
        >
          <StartLogo className={styles.startLogo} />
          Start
        </button>

        <nav className={styles.tasks} aria-label="Open windows">
          {order.map((id) => {
            const app = getApp(id);
            if (!app) return null;
            const on = activeId === id;
            const Icon = app.icon;
            return (
              <button
                key={id}
                type="button"
                className={`bevel-raised ${styles.task}${on ? " is-on" : ""}`}
                aria-pressed={on}
                title={windows[id]?.minimized ? `Restore ${app.label}` : app.label}
                onClick={() => toggle(id)}
              >
                <Icon className={styles.taskIcon} />
                <span>{app.label}</span>
              </button>
            );
          })}
        </nav>

        <button type="button" className={`bevel-raised btn ${styles.find}`} onClick={() => setFindOpen(true)}>
          Find
        </button>

        <div className={`bevel-sunken is-chrome ${styles.tray}`}>
          <span className={styles.dot} aria-hidden="true" />
          <Clock />
        </div>
      </footer>
      {startOpen && <StartMenu id={MENU_ID} startButtonRef={startRef} />}
    </>
  );
}
