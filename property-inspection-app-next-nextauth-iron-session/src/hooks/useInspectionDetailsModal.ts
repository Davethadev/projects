import { create } from 'zustand';

interface InspectionDetailsModalProps {
    isModalOpen: boolean;
    onModalOpen: () => void;
    onModalClose: () => void;
}

export const useInspectionDetailsModalProps = create<InspectionDetailsModalProps>((set) => ({
    isModalOpen: false,
    onModalOpen: () => set({ isModalOpen: true }),
    onModalClose: () => set({ isModalOpen: false })
}))