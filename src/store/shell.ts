import { create } from "zustand";
import { useWindows } from "./windows";

export type Phase = "booting" | "on" | "off";

type ShellStore = {
  phase: Phase;
  startOpen: boolean;
  findOpen: boolean;

  finishBoot: () => void;
  shutdown: () => void;
  reboot: () => void;
  setStartOpen: (open: boolean) => void;
  setFindOpen: (open: boolean) => void;
};

/** OS-level UI state: boot / on / off, Start menu and Find dialog. */
export const useShell = create<ShellStore>()((set) => ({
  phase: "booting",
  startOpen: false,
  findOpen: false,

  finishBoot: () => set({ phase: "on" }),
  shutdown: () => {
    useWindows.getState().closeAll();
    set({ phase: "off", startOpen: false, findOpen: false });
  },
  reboot: () => set({ phase: "booting" }),
  // Only one of Start menu / Find is open at a time.
  setStartOpen: (open) => set((s) => ({ startOpen: open, findOpen: open ? false : s.findOpen })),
  setFindOpen: (open) => set((s) => ({ findOpen: open, startOpen: open ? false : s.startOpen })),
}));
