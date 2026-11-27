import { links, profile, projects, skills } from "@/content/content";

type AppSummary = { id: string; label: string };

export type TerminalContext = {
  /** Apps shown on the desktop (what `ls` lists and `open` accepts). */
  apps: AppSummary[];
  hasApp: (id: string) => boolean;
  projectAppId: (projectId: string) => string;
};

/** What the terminal should do after printing the output. */
export type TerminalEffect =
  | { type: "open"; id: string }
  | { type: "clear" }
  | { type: "shutdown" };

export type TerminalResult = { output: string; effect?: TerminalEffect };

const firstName = profile.name.split(" ")[0].toLowerCase();
export const PROMPT = `${firstName}@os:~$`;

const HELP = `Commands:
  help         show this list
  whoami       who is this
  ls           list apps
  open <app>   open an app or project (e.g. open projects)
  projects     list projects
  skills       list skills
  contact      how to reach me
  date         current date and time
  clear        clear the screen
  shutdown     turn off AymanOS`;

function whoami() {
  return [
    profile.fullName,
    `${profile.role} · ${profile.company.title}, ${profile.company.name}`,
    `${profile.location} · ${profile.status}`,
  ].join("\n");
}

function listProjects() {
  const width = Math.max(...projects.map((p) => p.id.length)) + 2;
  return (
    projects.map((p) => `${p.id.padEnd(width)}${p.name} (${p.year})`).join("\n") +
    "\n\nType 'open <name>' to open one, e.g. 'open " +
    projects[0]?.id +
    "'."
  );
}

function listSkills() {
  return Object.entries(skills)
    .map(([group, list]) => `${group}:\n  ${list.join(", ")}`)
    .join("\n");
}

function contact() {
  const rows: [string, string][] = [["email", profile.email], ...links.map((l): [string, string] => [l.label.toLowerCase(), l.url])];
  const width = Math.max(...rows.map(([k]) => k.length)) + 2;
  return rows.map(([k, v]) => `${k.padEnd(width)}${v}`).join("\n");
}

function open(arg: string, ctx: TerminalContext): TerminalResult {
  const q = arg.toLowerCase();
  if (!q) return { output: "Usage: open <app>. Try 'ls'." };
  const app = ctx.apps.find((a) => a.id === q || a.label.toLowerCase().startsWith(q));
  if (app) return { output: `Opening ${app.label}…`, effect: { type: "open", id: app.id } };
  const project = projects.find((p) => p.id === q || p.name.toLowerCase().startsWith(q));
  if (project) {
    return {
      output: `Opening ${project.name}…`,
      effect: { type: "open", id: ctx.projectAppId(project.id) },
    };
  }
  return { output: `No app called '${arg}'. Try 'ls'.` };
}

/** Runs one command line. Pure apart from reading the clock for `date`. */
export function runCommand(line: string, ctx: TerminalContext): TerminalResult {
  const [cmd = "", ...args] = line.trim().split(/\s+/);
  switch (cmd.toLowerCase()) {
    case "":
      return { output: "" };
    case "help":
      return { output: HELP };
    case "whoami":
      return { output: whoami() };
    case "ls":
      return { output: ctx.apps.map((a) => a.id).join("  ") };
    case "open":
      return open(args.join(" "), ctx);
    case "projects":
      return { output: listProjects() };
    case "skills":
      return { output: listSkills() };
    case "contact":
      return { output: contact() };
    case "date":
      return { output: new Date().toString() };
    case "clear":
      return { output: "", effect: { type: "clear" } };
    case "shutdown":
      return { output: "Shutting down…", effect: { type: "shutdown" } };
    case "sudo":
      if (args.join(" ").toLowerCase() === "hire-me") {
        return ctx.hasApp("mail")
          ? { output: "Permission granted. Opening Mail…", effect: { type: "open", id: "mail" } }
          : { output: `Permission granted. Say hi at ${profile.email}` };
      }
      return { output: "Nice try." };
    default:
      return { output: `command not found: ${cmd}. Type 'help'.` };
  }
}
