import { about } from "@/content/content";
import styles from "./About.module.css";

const menu = ["File", "Edit", "Search", "Help"];

/** Notepad-style text file. */
export function About() {
  return (
    <div className={styles.wrap}>
      {/* Decorative menu bar, like Notepad. Not interactive. */}
      <div className={styles.menu} aria-hidden="true">
        {menu.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className={`bevel-sunken ${styles.paper}`}>
        <p className={styles.note}>{about}</p>
      </div>
    </div>
  );
}
