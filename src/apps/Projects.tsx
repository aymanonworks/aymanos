import { projects } from "@/content/content";
import { makeFileIcon } from "@/os/icons";
import type { AppProps } from "./registry";
import { projectAppId } from "./projectApps";
import styles from "./Projects.module.css";

const items = projects.map((p) => ({ project: p, Icon: makeFileIcon(p.color) }));

/** Folder view of every project in content.ts. */
export function Projects({ openApp }: AppProps) {
  return (
    <div className={styles.wrap}>
      <div className={`bevel-sunken ${styles.pane}`}>
        <ul className={styles.files}>
          {items.map(({ project, Icon }) => (
            <li key={project.id}>
              <button
                type="button"
                className={styles.file}
                onClick={() => openApp(projectAppId(project.id))}
              >
                <Icon className={styles.fileIcon} />
                <span>{project.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.statusbar}>
        <div className="bevel-sunken is-chrome">{projects.length} object(s)</div>
        <div className={`bevel-sunken is-chrome ${styles.grow}`}>One click opens a project.</div>
      </div>
    </div>
  );
}
