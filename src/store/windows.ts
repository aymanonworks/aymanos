import { create } from "zustand";

export type WindowState = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

export type Size = { width: number; height: number };

type WindowsStore = {
  windows: Record<string, WindowState>;
  /** Open order, used for taskbar button order. */
  order: string[];
  topZ: number;
  cascade: number;

  open: (id: string, size: Size) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  toggleMaximize: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  /** Taskbar button: restore if minimized, minimize if focused, otherwise focus. */
  toggleFromTaskbar: (id: string) => void;
  closeAll: () => void;
};

/** Width kept free on the left so new windows don't cover the desktop icons. */
const ICON_COLUMN = 100;
const TASKBAR_H = 40;
const EDGE = 4;

function initialPlacement(size: Size, cascade: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight - TASKBAR_H;
  const width = Math.min(size.width, vw - EDGE * 4);
  const height = Math.min(size.height, vh - EDGE * 4);
  const minX = vw - width - EDGE >= ICON_COLUMN ? ICON_COLUMN : EDGE;
  const x = clamp((vw - width) / 2 - 60 + cascade * 28, minX, vw - width - EDGE);
  const y = clamp(70 + cascade * 26, EDGE, vh - height - EDGE);
  return { x: Math.round(x), y: Math.round(y), width, height };
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

/** The id of the highest visible window, or null. */
export function topVisibleId(windows: Record<string, WindowState>): string | null {
  let best: WindowState | null = null;
  for (const w of Object.values(windows)) {
    if (!w.minimized && (!best || w.z > best.z)) best = w;
  }
  return best ? best.id : null;
}

export const useWindows = create<WindowsStore>()((set, get) => ({
  windows: {},
  order: [],
  topZ: 10,
  cascade: 0,

  open: (id, size) => {
    const { windows, topZ, cascade, order } = get();
    const z = topZ + 1;
    const existing = windows[id];
    if (existing) {
      set({ windows: { ...windows, [id]: { ...existing, minimized: false, z } }, topZ: z });
      return;
    }
    const placement = initialPlacement(size, cascade);
    set({
      windows: {
        ...windows,
        [id]: { id, ...placement, z, minimized: false, maximized: false },
      },
      order: [...order, id],
      topZ: z,
      cascade: (cascade + 1) % 6,
    });
  },

  close: (id) => {
    const { windows, order } = get();
    if (!windows[id]) return;
    const rest = { ...windows };
    delete rest[id];
    set({ windows: rest, order: order.filter((o) => o !== id) });
  },

  focus: (id) => {
    const { windows, topZ } = get();
    const w = windows[id];
    if (!w) return;
    if (!w.minimized && topVisibleId(windows) === id) return;
    const z = topZ + 1;
    set({ windows: { ...windows, [id]: { ...w, minimized: false, z } }, topZ: z });
  },

  minimize: (id) => {
    const { windows } = get();
    const w = windows[id];
    if (!w) return;
    set({ windows: { ...windows, [id]: { ...w, minimized: true } } });
  },

  toggleMaximize: (id) => {
    const { windows } = get();
    const w = windows[id];
    if (!w) return;
    set({ windows: { ...windows, [id]: { ...w, maximized: !w.maximized } } });
  },

  move: (id, x, y) => {
    const { windows } = get();
    const w = windows[id];
    if (!w) return;
    set({ windows: { ...windows, [id]: { ...w, x, y } } });
  },

  toggleFromTaskbar: (id) => {
    const { windows, focus, minimize } = get();
    const w = windows[id];
    if (!w) return;
    if (w.minimized) focus(id);
    else if (topVisibleId(windows) === id) minimize(id);
    else focus(id);
  },

  closeAll: () => set({ windows: {}, order: [], cascade: 0 }),
}));
