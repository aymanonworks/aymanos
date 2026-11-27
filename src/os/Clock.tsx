"use client";

import { useSyncExternalStore } from "react";

const format = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(timer);
}

/** Tray clock. Renders empty on the server so the time never mismatches on hydration. */
export function Clock() {
  const time = useSyncExternalStore(subscribe, format, () => "");
  return <time suppressHydrationWarning>{time}</time>;
}
