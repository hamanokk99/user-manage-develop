import { create } from "zustand";
import { UserInfo } from "../types/userType";

type UserStore = {
  loginUser: UserInfo | undefined;
  setUserInfo: (loginuser: UserInfo | undefined) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  loginUser: undefined,
  setUserInfo: (loginUser) => set(() => ({ loginUser })),
}));
