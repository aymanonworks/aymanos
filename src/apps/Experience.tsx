import { experience } from "@/content/content";
import { LogList } from "./LogList";
import styles from "./Experience.module.css";

export function Experience() {
  return (
    <div className={styles.pad}>
      <LogList entries={experience} />
    </div>
  );
}
