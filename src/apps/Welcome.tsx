import { profile } from "@/content/content";
import type { AppProps } from "./registry";
import styles from "./Welcome.module.css";

const firstName = profile.name.split(" ")[0];
const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .toUpperCase();

/** Shortcut buttons. Each one only shows once its app exists in the registry. */
const shortcuts = [
  { app: "projects", label: "Browse projects", primary: true },
  { app: "mail", label: "Write me", primary: false },
  { app: "terminal", label: "Open terminal", primary: false },
];

export function Welcome({ openApp, hasApp }: AppProps) {
  const available = shortcuts.filter((s) => hasApp(s.app));

  return (
    <div className={styles.pad}>
      <div className={styles.hero}>
        <div className={`bevel-sunken ${styles.avatar}`} aria-hidden="true">
          <b className="pixel">{initials}</b>
        </div>
        <div>
          <h1 className={styles.heading}>
            Hi, I&apos;m {firstName}.
            <br />
            {profile.tagline}
          </h1>
          <p className={styles.status}>
            <span className={styles.dot} aria-hidden="true" />
            <span>
              {profile.role} · {profile.company.title}, {profile.company.name} ·{" "}
              {profile.status} · {profile.location}
            </span>
          </p>
          {available.length > 0 && (
            <div className={styles.row}>
              {available.map((s) => (
                <button
                  key={s.app}
                  type="button"
                  className={`bevel-raised btn${s.primary ? " is-primary" : ""}`}
                  onClick={() => openApp(s.app)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
          <p className={styles.tip}>Tip: drag windows by their title bar</p>
        </div>
      </div>
    </div>
  );
}
