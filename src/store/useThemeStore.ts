import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ThemeColor = 'sage' | 'clay' | 'ivory' | 'olive' | 'frost' | 'midnight';

interface ThemeState {
  theme: ThemeColor;
  isDark: boolean;
  animationsEnabled: boolean;
  setTheme: (theme: ThemeColor) => void;
  toggleDarkMode: () => void;
  toggleAnimations: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'sage',
      isDark: false,
      animationsEnabled: true,
      setTheme: (theme) => set({ theme }),
      toggleDarkMode: () => set((state) => ({ isDark: !state.isDark })),
      toggleAnimations: () => set((state) => ({ animationsEnabled: !state.animationsEnabled })),
    }),
    {
      name: 'calcora-theme-storage',
    }
  )
);
