"use client";

import { useEffect, useRef, type KeyboardEvent, type RefObject } from "react";
import { getApp, startMenuApps } from "@/apps/registry";
import { links, profile } from "@/content/content";
import { useShell } from "@/store/shell";
import { useWindows } from "@/store/windows";
import { FindIcon, LinkIcon, PowerIcon } from "./icons";
import styles from "./StartMenu.module.css";

type Props = {
  id: string;
  startButtonRef: RefObject<HTMLButtonElement | null>;
};

const firstName = profile.name.split(" ")[0];

function shortcutLabel() {
  return /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl+K";
}

export function StartMenu({ id, startButtonRef }: Props) {
  const setStartOpen = useShell((s) => s.setStartOpen);
  const setFindOpen = useShell((s) => s.setFindOpen);
  const shutdown = useShell((s) => s.shutdown);
  const open = useWindows((s) => s.open);
  const menuRef = useRef<HTMLDivElement>(null);

  const items = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  const close = (returnFocus: boolean) => {
    setStartOpen(false);
    if (returnFocus) startButtonRef.current?.focus();
  };

  // Focus the first item on open; close on any pointer down outside the menu and Start button.
  useEffect(() => {
    items()[0]?.focus();
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (menuRef.current?.contains(t) || startButtonRef.current?.contains(t)) return;
      setStartOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [setStartOpen, startButtonRef]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const move = (n: number) => list[(n + list.length) % list.length]?.focus();
    if (e.key === "ArrowDown") move(i + 1);
    else if (e.key === "ArrowUp") move(i - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(list.length - 1);
    else if (e.key === "Escape") close(true);
    else if (e.key === "Tab") {
      close(false);
      return;
    } else return;
    e.preventDefault();
  };

  const openApp = (appId: string) => {
    const app = getApp(appId);
    if (app) open(app.id, app.defaultSize);
    setStartOpen(false);
  };

  return (
    <div
      ref={menuRef}
      id={id}
      className={`bevel-raised ${styles.menu}`}
      role="menu"
      aria-label="Start"
      onKeyDown={onKeyDown}
    >
      <div className={`pixel ${styles.side}`} aria-hidden="true">
        {firstName}
        <em>OS</em>
      </div>
      <div className={styles.list}>
        {startMenuApps.map((app) => {
          const Icon = app.icon;
          return (
            <button
              key={app.id}
              type="button"
              role="menuitem"
              tabIndex={-1}
              className={styles.item}
              onClick={() => openApp(app.id)}
            >
              <Icon className={styles.icon} />
              {app.label}
            </button>
          );
        })}
        <hr className={styles.sep} />
        {links.map((l) => (
          <a
            key={l.url}
            role="menuitem"
            tabIndex={-1}
            className={styles.item}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setStartOpen(false)}
          >
            <LinkIcon className={styles.icon} />
            {l.label}
          </a>
        ))}
        <hr className={styles.sep} />
        <button
          type="button"
          role="menuitem"
          tabIndex={-1}
          className={styles.item}
          onClick={() => setFindOpen(true)}
        >
          <FindIcon className={styles.icon} />
          Find…
          <kbd className={styles.kbd}>{shortcutLabel()}</kbd>
        </button>
        <button type="button" role="menuitem" tabIndex={-1} className={styles.item} onClick={shutdown}>
          <PowerIcon className={styles.icon} />
          Shut down…
        </button>
      </div>
    </div>
  );
}
