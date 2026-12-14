
import { z } from "zod";

export const skillsQuerySchema = z.object({
  category: z.string().trim().min(1).max(50).optional(),
});

const skillFields = {
  name: z.string().trim().min(2).max(100),
  category: z.string().trim().min(2).max(50),
  icon: z.string().trim().max(255).nullable().optional(),
  position: z.number().int().min(0).default(0),
};

export const createSkillSchema = z.object(skillFields).strict();

export const updateSkillSchema = z
  .object(skillFields)
  .strict()
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "Debes proporcionar al menos un campo para actualizar." }
  );

export const skillIdSchema = z.object({
  id: z.string().uuid(),
});

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;
