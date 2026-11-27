import { projects, skills } from "@/content/content";

export type SearchKind = "App" | "Project" | "Skill";

export type SearchEntry = {
  key: string;
  name: string;
  kind: SearchKind;
  /** App id to open when chosen. */
  target: string;
  /** Extra words that should match (stack, group…). */
  keywords: string;
};

type AppSummary = { id: string; label: string; title: string };

/** Everything Find can open: apps, projects and individual skills. */
export function buildSearchIndex(
  apps: AppSummary[],
  projectAppId: (projectId: string) => string,
): SearchEntry[] {
  const appEntries = apps.map<SearchEntry>((a) => ({
    key: `app-${a.id}`,
    name: a.label,
    kind: "App",
    target: a.id,
    keywords: `${a.id} ${a.title}`,
  }));
  const projectEntries = projects.map<SearchEntry>((p) => ({
    key: `project-${p.id}`,
    name: p.name,
    kind: "Project",
    target: projectAppId(p.id),
    keywords: `${p.id} ${p.kind} ${p.stack.join(" ")} ${p.year}`,
  }));
  const skillEntries = Object.entries(skills).flatMap(([group, list]) =>
    list.map<SearchEntry>((s) => ({
      key: `skill-${group}-${s}`,
      name: s,
      kind: "Skill",
      target: "skills",
      keywords: group,
    })),
  );
  return [...appEntries, ...projectEntries, ...skillEntries];
}

/** Case-insensitive match on name and keywords. Empty query lists the first entries. */
export function search(index: SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return index.slice(0, limit);
  const nameHits = index.filter((e) => e.name.toLowerCase().includes(q));
  const keywordHits = index.filter(
    (e) => !nameHits.includes(e) && e.keywords.toLowerCase().includes(q),
  );
  return [...nameHits, ...keywordHits].slice(0, limit);
}
