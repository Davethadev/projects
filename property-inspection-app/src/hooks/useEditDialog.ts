import { create } from 'zustand';

interface EditDialogProps {
    isEditOpen: boolean;
    onEditOpen: () => void;
    onEditClose: () => void;
}

export const useEditDialog = create<EditDialogProps>((set) => ({
    isEditOpen: false,
    onEditOpen: () => set({ isEditOpen: true }),
    onEditClose: () => set({ isEditOpen: false })
}))