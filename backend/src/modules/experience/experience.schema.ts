import { z } from "zod";

export const experienceQuerySchema = z.object({
  current: z.enum(["true", "false"]).optional(),
});

const experienceFields = {
  company: z.string().trim().min(2).max(150),
  position: z.string().trim().min(2).max(150),
  description: z.string().trim().min(10).max(5000),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable().optional(),
  current: z.boolean().default(false),
  positionOrder: z.number().int().min(0).default(0),
};

export const createExperienceSchema = z
  .object(experienceFields)
  .refine(
    (data) => !data.current || data.endDate == null,
    {
      message: "Una experiencia actual no debe tener fecha de finalización.",
      path: ["endDate"],
    }
  )
  .refine(
    (data) => !data.endDate || data.endDate >= data.startDate,
    {
      message: "La fecha de finalización no puede ser anterior a la fecha de inicio.",
      path: ["endDate"],
    }
  );

export const updateExperienceSchema = z
  .object({
    company: z.string().trim().min(2).max(150).optional(),
    position: z.string().trim().min(2).max(150).optional(),
    description: z.string().trim().min(10).max(5000).optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().nullable().optional(),
    current: z.boolean().optional(),
    positionOrder: z.number().int().min(0).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar.",
  });

export const experienceIdSchema = z.object({
  id: z.string().uuid(),
});

export type CreateExperienceInput = z.infer<
  typeof createExperienceSchema
>;

export type UpdateExperienceInput = z.infer<
  typeof updateExperienceSchema
>;