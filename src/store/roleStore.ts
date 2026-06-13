import {create} from 'zustand';
import type {ThemeMode, UserRole} from '@/types/appTypes';

type RoleState = {
  role: UserRole | null;
  themeMode: ThemeMode;
  hasSeenLaunch: boolean;
  setRole: (role: UserRole) => void;
  clearRole: () => void;
  toggleTheme: () => void;
  completeLaunch: () => void;
};

export const useRoleStore = create<RoleState>((set) => ({
  role: null,
  themeMode: 'light',
  hasSeenLaunch: false,
  setRole: (role) => set({role}),
  clearRole: () => set({role: null}),
  toggleTheme: () => set((state) => ({themeMode: state.themeMode === 'light' ? 'dark' : 'light'})),
  completeLaunch: () => set({hasSeenLaunch: true}),
}));
