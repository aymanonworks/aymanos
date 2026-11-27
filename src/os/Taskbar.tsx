"use client";

import { getApp } from "@/apps/registry";
import { topVisibleId, useWindows } from "@/store/windows";
import { Clock } from "./Clock";
import { StartLogo } from "./icons";
import styles from "./Taskbar.module.css";

export function Taskbar() {
  const order = useWindows((s) => s.order);
  const windows = useWindows((s) => s.windows);
  const toggle = useWindows((s) => s.toggleFromTaskbar);
  const activeId = topVisibleId(windows);

  return (
    <footer className={`bevel-raised ${styles.bar}`}>
      {/* Not wired yet: the Start menu arrives in step 4. */}
      <button type="button" className={`bevel-raised btn ${styles.start}`}>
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

      <div className={`bevel-sunken is-chrome ${styles.tray}`}>
        <span className={styles.dot} aria-hidden="true" />
        <Clock />
      </div>
    </footer>
  );
}
