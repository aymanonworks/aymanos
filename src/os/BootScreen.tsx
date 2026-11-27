"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/media";
import styles from "./BootScreen.module.css";

type Props = {
  onDone: () => void;
  /** How long the boot screen stays up. */
  duration: number;
};

/** Startup screen. Any click or key skips it; under reduced motion it closes at once. */
export function BootScreen({ onDone, duration }: Props) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, prefersReducedMotion() ? 0 : duration);
    const skip = () => onDone();
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
    };
  }, [onDone, duration]);

  return (
    <div className={styles.screen} onClick={onDone} role="status" aria-label="AymanOS is starting up. Click or press any key to skip.">
      <div>
        <p className={`pixel ${styles.logo}`}>
          Ayman<span>OS</span>
          <sup>26</sup>
        </p>
        <div className={styles.load} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className={styles.text}>Starting up…</p>
      </div>
    </div>
  );
}
