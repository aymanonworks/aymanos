"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { AppDefinition } from "@/apps/registry";
import { desktopApps, getApp } from "@/apps/registry";
import { isMobile } from "@/lib/media";
import { useWindows } from "@/store/windows";
import styles from "./Window.module.css";

type Props = {
  app: AppDefinition;
  active: boolean;
};

type Drag = { pointerId: number; startX: number; startY: number; originX: number; originY: number };

/** How much of a window must stay on screen while dragging. */
const KEEP_VISIBLE = 80;

const hasApp = (id: string) => Boolean(getApp(id));
const appList = desktopApps.map(({ id, label }) => ({ id, label }));

export function Window({ app, active }: Props) {
  const state = useWindows((s) => s.windows[app.id]);
  const focus = useWindows((s) => s.focus);
  const minimize = useWindows((s) => s.minimize);
  const toggleMaximize = useWindows((s) => s.toggleMaximize);
  const close = useWindows((s) => s.close);
  const move = useWindows((s) => s.move);
  const open = useWindows((s) => s.open);

  const rootRef = useRef<HTMLElement>(null);
  const drag = useRef<Drag | null>(null);

  // Move keyboard focus into a window when it opens, unless the app already focused something inside it.
  useEffect(() => {
    const root = rootRef.current;
    if (root && !root.contains(document.activeElement)) root.focus({ preventScroll: true });
  }, []);

  if (!state) return null;

  const openApp = (id: string) => {
    const target = getApp(id);
    if (target) open(id, target.defaultSize);
  };

  const onTitlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    if (state.maximized || isMobile()) return;
    drag.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: state.x,
      originY: state.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onTitlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const desk = rootRef.current?.parentElement;
    const deskW = desk?.clientWidth ?? window.innerWidth;
    const deskH = desk?.clientHeight ?? window.innerHeight;
    const x = Math.max(
      -state.width + KEEP_VISIBLE,
      Math.min(deskW - KEEP_VISIBLE, d.originX + e.clientX - d.startX),
    );
    const y = Math.max(0, Math.min(deskH - 30, d.originY + e.clientY - d.startY));
    move(app.id, Math.round(x), Math.round(y));
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId === e.pointerId) drag.current = null;
  };

  const classes = [
    "bevel-raised",
    styles.win,
    active ? styles.active : "",
    state.maximized ? styles.maximized : "",
    state.minimized ? styles.minimized : "",
  ]
    .filter(Boolean)
    .join(" ");

  const Icon = app.icon;
  const Body = app.component;

  return (
    <section
      ref={rootRef}
      className={classes}
      style={{ left: state.x, top: state.y, width: state.width, height: state.height, zIndex: state.z }}
      aria-label={app.title}
      tabIndex={-1}
      onPointerDown={() => focus(app.id)}
      onFocus={() => focus(app.id)}
      hidden={state.minimized}
    >
      <div
        className={styles.titlebar}
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if ((e.target as HTMLElement).closest("button") || isMobile()) return;
          toggleMaximize(app.id);
        }}
      >
        <Icon className={styles.icon} />
        <h2 className={styles.title}>{app.title}</h2>
        <button
          type="button"
          className={`bevel-raised ${styles.ctrl}`}
          aria-label={`Minimize ${app.label}`}
          onClick={() => minimize(app.id)}
        >
          <span aria-hidden="true">_</span>
        </button>
        <button
          type="button"
          className={`bevel-raised ${styles.ctrl} ${styles.maxBtn}`}
          aria-label={state.maximized ? `Restore ${app.label}` : `Maximize ${app.label}`}
          onClick={() => toggleMaximize(app.id)}
        >
          <span aria-hidden="true">{state.maximized ? "❐" : "□"}</span>
        </button>
        <button
          type="button"
          className={`bevel-raised ${styles.ctrl}`}
          aria-label={`Close ${app.label}`}
          onClick={() => close(app.id)}
        >
          <span aria-hidden="true">✕</span>
        </button>
      </div>
      <div className={`selectable ${styles.body}`}>
        <Body openApp={openApp} hasApp={hasApp} apps={appList} />
      </div>
    </section>
  );
}
