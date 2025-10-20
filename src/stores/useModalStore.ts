import { create } from 'zustand';

type ModalStore = {
  isOpen: boolean;
  content: React.ReactNode | null;
  setContent: (content: React.ReactNode | null) => void;
  toggleModal: (isOpen: boolean) => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  isOpen: false,
  content: null,
  setContent: (content) => set(() => ({ content })),
  toggleModal: () => set((state:ModalStore) => ({ isOpen: !state.isOpen })),
}));

export default useModalStore;