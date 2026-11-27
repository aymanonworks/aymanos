"use client";

import { useEffect, useRef } from "react";
import styles from "./ShutdownScreen.module.css";

type Props = { onReboot: () => void };

/** "Safe to close" screen. Click (or Enter / Space) boots again. */
export function ShutdownScreen({ onReboot }: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <button ref={ref} type="button" className={styles.screen} onClick={onReboot}>
      <span className={styles.main}>It&apos;s now safe to close this tab.</span>
      <span className={styles.hint}>(or click anywhere to boot again)</span>
    </button>
  );
}
