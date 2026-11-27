import styles from "./LogList.module.css";

export type LogEntry = { when: string; title: string; org: string; detail: string };

/** Dated list used by Experience and Education. */
export function LogList({ entries }: { entries: LogEntry[] }) {
  return (
    <ul className={styles.log}>
      {entries.map((e) => (
        <li key={`${e.when}-${e.title}`}>
          <span className={styles.when}>{e.when}</span>
          <div>
            <h3 className={styles.title}>{e.title}</h3>
            <p className={styles.org}>{e.org}</p>
            <p className={styles.detail}>{e.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
