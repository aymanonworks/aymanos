import type { ComponentType } from "react";
import { profile } from "@/content/content";
import { ComputerIcon } from "@/os/icons";
import { Welcome } from "./Welcome";

/** Props every app component receives from its window. */
export type AppProps = {
  openApp: (id: string) => void;
  hasApp: (id: string) => boolean;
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
];

export const apps: Record<string, AppDefinition> = Object.fromEntries(
  definitions.map((d) => [d.id, d]),
);

/** Desktop icon order. */
export const desktopApps = definitions.filter((d) => !d.hidden);

export function getApp(id: string): AppDefinition | undefined {
  return apps[id];
}
