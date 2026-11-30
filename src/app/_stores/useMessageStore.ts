import { create } from "zustand";

type MessageStore = {
  isOpen: boolean;
  message: string;
  showMessage: (message: string) => void;
  closeMessage: () => void;
};

// 登録・更新の完了メッセージ（共通レイアウトで表示する）
export const useMessageStore = create<MessageStore>((set) => ({
  isOpen: false,
  message: "",
  showMessage: (message) => set(() => ({ isOpen: true, message })),
  closeMessage: () => set(() => ({ isOpen: false })),
}));
