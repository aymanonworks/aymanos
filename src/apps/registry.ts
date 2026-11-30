import type { ComponentType } from "react";
import { profile } from "@/content/content";
import {
  BinIcon,
  ComputerIcon,
  DiplomaIcon,
  FolderIcon,
  LogIcon,
  MailIcon,
  NotepadIcon,
  SkillsIcon,
  TerminalIcon,
} from "@/os/icons";
import { About } from "./About";
import { Education } from "./Education";
import { Experience } from "./Experience";
import { Mail } from "./Mail";
import { projectApps } from "./projectApps";
import { Projects } from "./Projects";
import { RecycleBin } from "./RecycleBin";
import { Skills } from "./Skills";
import { Terminal } from "./Terminal";
import { Welcome } from "./Welcome";

/** Props every app component receives from its window. */
export type AppProps = {
  openApp: (id: string) => void;
  hasApp: (id: string) => boolean;
  /** Desktop apps, for apps that list or search them (Terminal). */
  apps: { id: string; label: string }[];
};

export type AppDefinition = {
  id: string;
  /** Window title bar text. */
  title: string;
  /** Short name: desktop icon, taskbar button, Start menu. */
  label: string;
  icon: ComponentType<{ className?: string }>;
  defaultSize: { width: number; height: number };
  component: ComponentType<AppProps>;
  /** Hidden apps (e.g. project detail windows) get no desktop icon. */
  hidden?: boolean;
};

const firstName = profile.name.split(" ")[0];

const definitions: AppDefinition[] = [
  {
    id: "welcome",
    title: `Welcome — ${profile.name}`,
    label: `${firstName}.exe`,
    icon: ComputerIcon,
    defaultSize: { width: 520, height: 330 },
    component: Welcome,
  },
  {
    id: "projects",
    title: `C:\\${firstName}\\Projects`,
    label: "Projects",
    icon: FolderIcon,
    defaultSize: { width: 540, height: 330 },
    component: Projects,
  },
  {
    id: "about",
    title: "about-me.txt — Notepad",
    label: "About me.txt",
    icon: NotepadIcon,
    defaultSize: { width: 520, height: 440 },
    component: About,
  },
  {
    id: "experience",
    title: "experience.log",
    label: "Experience",
    icon: LogIcon,
    defaultSize: { width: 540, height: 360 },
    component: Experience,
  },
  {
    id: "education",
    title: "Education",
    label: "Education",
    icon: DiplomaIcon,
    defaultSize: { width: 540, height: 440 },
    component: Education,
  },
  {
    id: "skills",
    title: "System Properties — Skills",
    label: "Skills",
    icon: SkillsIcon,
    defaultSize: { width: 600, height: 320 },
    component: Skills,
  },
  {
    id: "terminal",
    title: `${firstName.toLowerCase()}@os: ~`,
    label: "Terminal",
    icon: TerminalIcon,
    defaultSize: { width: 560, height: 340 },
    component: Terminal,
  },
  {
    id: "mail",
    title: "New message",
    label: "Mail",
    icon: MailIcon,
    defaultSize: { width: 460, height: 440 },
    component: Mail,
  },
  {
    id: "bin",
    title: "Recycle Bin",
    label: "Recycle Bin",
    icon: BinIcon,
    defaultSize: { width: 400, height: 300 },
    component: RecycleBin,
  },
  ...projectApps,
];

export const apps: Record<string, AppDefinition> = Object.fromEntries(
  definitions.map((d) => [d.id, d]),
);

/** Desktop icon order. */
export const desktopApps = definitions.filter((d) => !d.hidden);

/** Start menu order: the apps, without Welcome and Recycle Bin. */
export const startMenuApps = ["about", "projects", "experience", "education", "skills", "terminal", "mail"]
  .map((id) => apps[id])
  .filter((a): a is AppDefinition => Boolean(a));

export function getApp(id: string): AppDefinition | undefined {
  return apps[id];
}
