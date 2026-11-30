/**
 * Shareable links: which window a URL opens, and which URL a window gets.
 *   /                         → Welcome (the default)
 *   /?app=skills              → Skills
 *   /?app=projects&p=aires    → Projects folder with the AIRES project window on top
 * Pure functions: the caller passes the known app and project ids.
 */

const PROJECT_PREFIX = "project-";
const DEFAULT_APP = "welcome";

/** Query string (with leading "?", or "" for the default) for the window in front. */
export function searchForWindow(windowId: string | null): string {
  if (!windowId || windowId === DEFAULT_APP) return "";
  if (windowId.startsWith(PROJECT_PREFIX)) {
    const p = windowId.slice(PROJECT_PREFIX.length);
    return `?app=projects&p=${encodeURIComponent(p)}`;
  }
  return `?app=${encodeURIComponent(windowId)}`;
}

/**
 * Window ids to open, in order (last one ends up in front), for a query string.
 * Unknown apps or projects fall back to Welcome.
 */
export function windowsForSearch(
  search: string,
  isApp: (id: string) => boolean,
  isProject: (id: string) => boolean,
): string[] {
  const params = new URLSearchParams(search);
  const app = params.get("app")?.toLowerCase() ?? "";
  const project = params.get("p")?.toLowerCase() ?? "";

  if (app === "projects" && project && isProject(project)) {
    return ["projects", `${PROJECT_PREFIX}${project}`];
  }
  if (app && !app.startsWith(PROJECT_PREFIX) && isApp(app)) return [app];
  return [DEFAULT_APP];
}
