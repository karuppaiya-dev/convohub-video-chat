import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("ConvoHub-theme") || "forest",
  setTheme: (theme) => {
    localStorage.setItem("ConvoHub-theme", theme);
    set({ theme });
  },
}));
