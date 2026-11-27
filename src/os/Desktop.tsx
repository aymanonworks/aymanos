"use client";

import { useState } from "react";
import { desktopApps, getApp } from "@/apps/registry";
import { profile } from "@/content/content";
import { topVisibleId, useWindows } from "@/store/windows";
import { Window } from "./Window";
import styles from "./Desktop.module.css";

export function Desktop() {
  const order = useWindows((s) => s.order);
  const activeId = useWindows((s) => topVisibleId(s.windows));
  const open = useWindows((s) => s.open);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div
      className={`desktop-bg ${styles.desk}`}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setSelected(null);
      }}
    >
      <div className={`pixel ${styles.mark}`} aria-hidden="true">
        <b>{profile.name}</b>
        <span>
          {profile.company.title}, {profile.company.name}
        </span>
      </div>

      <nav className={styles.icons} aria-label="Desktop">
        {desktopApps.map((app) => {
          const Icon = app.icon;
          return (
            <button
              key={app.id}
              type="button"
              className={`${styles.icon} ${selected === app.id ? styles.selected : ""}`}
              onClick={() => {
                setSelected(app.id);
                open(app.id, app.defaultSize);
              }}
            >
              <Icon className={styles.iconImg} />
              <span>{app.label}</span>
            </button>
          );
        })}
      </nav>

      {order.map((id) => {
        const app = getApp(id);
        return app ? <Window key={id} app={app} active={activeId === id} /> : null;
      })}
    </div>
  );
}
