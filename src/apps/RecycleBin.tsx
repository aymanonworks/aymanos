import { recycleBin } from "@/content/content";
import styles from "./RecycleBin.module.css";

export function RecycleBin() {
  return (
    <ul className={styles.list}>
      {recycleBin.map((item) => (
        <li key={item.name}>
          <b>{item.name}</b>
          <br />
          {item.note}
        </li>
      ))}
    </ul>
  );
}
