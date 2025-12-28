import { create } from 'zustand';
import { User, UserStats } from '@/types';

interface AppState {
  user: User | null;
  theme: 'light' | 'dark';
  stats: UserStats | null;
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setStats: (stats: UserStats | null) => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  theme: (typeof window !== 'undefined' && localStorage.getItem('theme') as 'light' | 'dark') || 'light',
  stats: null,
  
  setUser: (user) => set({ user }),
  
  setTheme: (theme) => {
    set({ theme });
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme);
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
  },
  
  setStats: (stats) => set({ stats }),
  
  toggleTheme: () => {
    const newTheme = get().theme === 'light' ? 'dark' : 'light';
    get().setTheme(newTheme);
  },
}));
