import { z } from "zod";

// TODO: 入力チェックの定義を追加する
export const schema = z.object({
  dept: z.string(),
  section: z.string(),
  username: z.string(),
  email: z.string(),
});
