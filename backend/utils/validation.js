import { z } from "zod";

export const createJournalSchema = z.object({
  userId: z.string(),
  text: z.string().min(5),
  ambience: z.string().min(2),
});
