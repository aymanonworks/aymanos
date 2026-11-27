import { education, extras } from "@/content/content";
import { LogList } from "./LogList";
import styles from "./Education.module.css";

const sections = [
  { heading: "Certifications", items: extras.certifications },
  { heading: "Awards", items: extras.awards },
  { heading: "Clubs", items: extras.clubs },
];

export function Education() {
  return (
    <div className={styles.pad}>
      <LogList entries={education} />
      {sections.map((s) => (
        <section key={s.heading} className={styles.section}>
          <h3 className={styles.heading}>{s.heading}</h3>
          <ul className={styles.list}>
            {s.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
