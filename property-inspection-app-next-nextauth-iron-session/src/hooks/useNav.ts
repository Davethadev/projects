import { create } from 'zustand';

interface Nav {
    isNav: boolean;
    closeMenu: () => void;
    toggleNav: () => void;
}

export const useNav = create<Nav>((set) => ({
    isNav: false,
    closeMenu: () => set({ isNav: false }),
    toggleNav: () => set((state) => ({ isNav: !state.isNav })),
}));
