import { create } from "zustand";
import { LoginUser } from "@/app/_types/userType";

type UserStore = {
  loginUser: LoginUser | undefined;
  setUserInfo: (loginUser: LoginUser | undefined) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  loginUser: undefined,
  setUserInfo: (loginUser) => set(() => ({ loginUser })),
}));
