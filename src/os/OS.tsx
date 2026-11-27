"use client";

import { useCallback, useState } from "react";
import { getApp } from "@/apps/registry";
import { useWindows } from "@/store/windows";
import { BootScreen } from "./BootScreen";
import { Desktop } from "./Desktop";
import { Taskbar } from "./Taskbar";

const BOOT_MS = 1500;
const FIRST_APP = "welcome";

/** Root of the AymanOS shell: boot screen, then desktop + taskbar. */
export function OS() {
  const [booting, setBooting] = useState(true);
  const open = useWindows((s) => s.open);

  const finishBoot = useCallback(() => {
    setBooting(false);
    const app = getApp(FIRST_APP);
    if (app && Object.keys(useWindows.getState().windows).length === 0) {
      open(app.id, app.defaultSize);
    }
  }, [open]);

  return (
    <>
      <Desktop />
      <Taskbar />
      {booting && <BootScreen onDone={finishBoot} duration={BOOT_MS} />}
    </>
  );
}
