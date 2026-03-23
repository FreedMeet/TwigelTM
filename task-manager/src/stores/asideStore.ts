import { create } from "zustand";
import type { ReactNode } from "react";

interface AsideFrame {
  title: string;
  content: ReactNode;
}

interface AsideStore {
  stack: AsideFrame[];
  isDeep: boolean;
  pushAside: (title: string, content: ReactNode) => void;
  popAside: () => void;
  replaceAside: (title: string, content: ReactNode) => void;
  replaceRoot: (title: string, content: ReactNode) => void;
  closeAside: () => void;
}

export const useAsideStore = create<AsideStore>((set) => ({
  stack: [],
  isDeep: false,

  pushAside: (title, content) =>
    set((s) => ({
      stack: [...s.stack, { title, content }],
      isDeep: s.stack.length >= 1,
    })),

  popAside: () =>
    set((s) => {
      const next = s.stack.slice(0, -1);
      return {
        stack: next,
        isDeep: next.length > 1,
      };
    }),

  replaceAside: (title, content) =>
    set((s) => ({
      stack: [...s.stack.slice(0, -1), { title, content }],
    })),

  replaceRoot: (title, content) =>
    set((s) => {
      if (s.isDeep) return s;
      return { stack: [{ title, content }] };
    }),

  closeAside: () => set({ stack: [], isDeep: false }),
}));
