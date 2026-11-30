// 社員情報
export type UserInfo = {
  id?: number;
  dept: string;
  section: string;
  username: string;
  email: string;
};

// ログインしたユーザーの情報
export type LoginUser = {
  id: number;
  userId: string;
  dept: string;
  section: string;
  username: string;
};
