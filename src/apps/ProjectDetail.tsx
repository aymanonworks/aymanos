import type { Project } from "@/content/content";
import type { AppProps } from "./registry";
import styles from "./ProjectDetail.module.css";

type Props = AppProps & { project: Project };

export function ProjectDetail({ project, openApp, hasApp }: Props) {
  return (
    <article className={styles.pad}>
      <div className={`bevel-sunken pixel ${styles.shot}`} style={{ background: project.color }} aria-hidden="true">
        {project.name}
      </div>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.meta}>
        {project.kind} · {project.year}
      </p>

      <ul className={styles.tags} aria-label="Tech stack">
        {project.stack.map((s) => (
          <li key={s} className={`bevel-raised ${styles.tag}`}>
            {s}
          </li>
        ))}
      </ul>

      <p>{project.summary}</p>
      <ul className={styles.highlights}>
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className={styles.row}>
        {project.live && (
          <a className="bevel-raised btn is-primary" href={project.live} target="_blank" rel="noopener noreferrer">
            Visit live site
          </a>
        )}
        {project.repo && (
          <a
            className={`bevel-raised btn${project.live ? "" : " is-primary"}`}
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            View code
          </a>
        )}
        {hasApp("projects") && (
          <button type="button" className="bevel-raised btn" onClick={() => openApp("projects")}>
            Back to Projects
          </button>
        )}
      </div>
    </article>
  );
}
