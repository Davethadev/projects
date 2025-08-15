import { create } from 'zustand';

interface DropdownMenuProps {
    isMenuOpen: boolean;
    onMenuOpen: () => void;
    onMenuClose: () => void;
}

export const useDropdownMenu = create<DropdownMenuProps>((set) => ({
    isMenuOpen: false,
    onMenuOpen: () => set({ isMenuOpen: true }),
    onMenuClose: () => set({ isMenuOpen: false })
}))