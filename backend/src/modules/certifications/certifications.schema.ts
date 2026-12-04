
import { z } from "zod";

export const certificationsQuerySchema = z.object({
  institution: z.string().trim().min(1).max(100).optional(),
});
