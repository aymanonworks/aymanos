"use client";

import { useCallback, useEffect } from "react";
import { getApp } from "@/apps/registry";
import { useShell } from "@/store/shell";
import { useWindows } from "@/store/windows";
import { BootScreen } from "./BootScreen";
import { Desktop } from "./Desktop";
import { FindDialog } from "./FindDialog";
import { ShutdownScreen } from "./ShutdownScreen";
import { Taskbar } from "./Taskbar";

const BOOT_MS = 1500;
const FIRST_APP = "welcome";

/** Root of the AymanOS shell: boot screen, desktop + taskbar, Find, shutdown screen. */
export function OS() {
  const phase = useShell((s) => s.phase);
  const findOpen = useShell((s) => s.findOpen);
  const finishBoot = useShell((s) => s.finishBoot);
  const reboot = useShell((s) => s.reboot);
  const open = useWindows((s) => s.open);

  const onBootDone = useCallback(() => {
    finishBoot();
    const app = getApp(FIRST_APP);
    if (app && Object.keys(useWindows.getState().windows).length === 0) {
      open(app.id, app.defaultSize);
    }
  }, [finishBoot, open]);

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
