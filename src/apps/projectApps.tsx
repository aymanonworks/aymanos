import { projects, type Project } from "@/content/content";
import { makeFileIcon } from "@/os/icons";
import type { AppDefinition, AppProps } from "./registry";
import { ProjectDetail } from "./ProjectDetail";

/** Window id for a project's detail window, e.g. "project-aires". */
export function projectAppId(projectId: string): string {
  return `project-${projectId}`;
}

function makeProjectApp(project: Project): AppDefinition {
  function ProjectWindow(props: AppProps) {
    return <ProjectDetail project={project} {...props} />;
  }
  return {
    id: projectAppId(project.id),
    title: project.name,
    label: project.name,
    icon: makeFileIcon(project.color),
    defaultSize: { width: 500, height: 460 },
    component: ProjectWindow,
    hidden: true,
  };
}

/** One hidden app per project in content.ts. Adding a project needs no UI change. */
export const projectApps: AppDefinition[] = projects.map(makeProjectApp);
