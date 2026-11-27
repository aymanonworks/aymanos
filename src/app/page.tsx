import { profile } from "@/content/content";
import styles from "./page.module.css";

// Temporary placeholder. Replaced by the desktop in step 2.
export default function Home() {
  return (
    <main className={`desktop-bg ${styles.placeholder}`}>
      <div>
        <h1 className={`pixel ${styles.title}`}>
          Ayman<em>OS</em>
        </h1>
        <p className={styles.role}>
          {profile.fullName} · {profile.role}
        </p>
      </div>
    </main>
  );
}
