import { z } from "zod";

// TODO: 入力チェックの定義を追加する
export const schema = z.object({
  userId: z.string(),
  passwd: z.string(),
});
