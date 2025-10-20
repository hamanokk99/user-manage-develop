import { z } from "zod";

export const schema = z.object({
  dept: z.string().optional(),
  section: z.string().optional(),
  username: z.string().optional(),
  email: z.string().optional(),
});
