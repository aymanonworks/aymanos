"use client";

import { useCallback, useEffect } from "react";
import { projectAppId } from "@/apps/projectApps";
import { getApp } from "@/apps/registry";
import { searchForWindow, windowsForSearch } from "@/lib/url";
import { useShell } from "@/store/shell";
import { topVisibleId, useWindows } from "@/store/windows";
import { BootScreen } from "./BootScreen";
import { Desktop } from "./Desktop";
import { FindDialog } from "./FindDialog";
import { ShutdownScreen } from "./ShutdownScreen";
import { Taskbar } from "./Taskbar";

const BOOT_MS = 1500;

const isApp = (id: string) => Boolean(getApp(id));
const isProject = (id: string) => Boolean(getApp(projectAppId(id)));

/** Keeps the address bar pointing at the front window, without adding history entries. */
function syncUrl() {
  const { phase } = useShell.getState();
  if (phase === "booting") return; // keep the incoming link until it has been opened
  const front = phase === "on" ? topVisibleId(useWindows.getState().windows) : null;
  const next = window.location.pathname + searchForWindow(front);
  if (next !== window.location.pathname + window.location.search) {
    window.history.replaceState(window.history.state, "", next);
  }
}

/** Root of the AymanOS shell: boot screen, desktop + taskbar, Find, shutdown screen. */
export function OS() {
  const phase = useShell((s) => s.phase);
  const findOpen = useShell((s) => s.findOpen);
  const finishBoot = useShell((s) => s.finishBoot);
  const reboot = useShell((s) => s.reboot);
  const open = useWindows((s) => s.open);

  // After boot, open whatever the link asks for (?app=…&p=…), or Welcome.
  const onBootDone = useCallback(() => {
    // Read the link first: finishBoot() triggers the URL sync, which rewrites the address bar.
    const wanted = windowsForSearch(window.location.search, isApp, isProject);
    finishBoot();
    if (Object.keys(useWindows.getState().windows).length > 0) return;
    for (const id of wanted) {
      const app = getApp(id);
      if (app) open(app.id, app.defaultSize);
    }
  }, [finishBoot, open]);

  useEffect(() => {
    const unsubWindows = useWindows.subscribe(syncUrl);
    const unsubShell = useShell.subscribe(syncUrl);
    return () => {
      unsubWindows();
      unsubShell();
    };
  }, []);

  // Global keys: Ctrl/Cmd+K toggles Find, Esc closes the Start menu and Find.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const shell = useShell.getState();
      if (shell.phase !== "on") return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        shell.setFindOpen(!shell.findOpen);
      } else if (e.key === "Escape") {
        if (shell.findOpen) shell.setFindOpen(false);
        if (shell.startOpen) shell.setStartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Desktop />
      <Taskbar />
      {phase === "on" && findOpen && <FindDialog />}
      {phase === "booting" && <BootScreen onDone={onBootDone} duration={BOOT_MS} />}
      {phase === "off" && <ShutdownScreen onReboot={reboot} />}
    </>
  );
}
