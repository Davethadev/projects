import { create } from 'zustand';

interface RescheduleDialogProps {
    isRescheduleOpen: boolean;
    onRescheduleOpen: () => void;
    onRescheduleClose: () => void;
}

export const useRescheduleDialog = create<RescheduleDialogProps>((set) => ({
    isRescheduleOpen: false,
    onRescheduleOpen: () => set({ isRescheduleOpen: true }),
    onRescheduleClose: () => set({ isRescheduleOpen: false })
}))