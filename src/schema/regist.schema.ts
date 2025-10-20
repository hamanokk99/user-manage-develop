import { z } from "zod";

export const schema = z.object({
  dept: z.string(),
  section: z.string(),
  username: z.string(),
  email: z.string(),
});
