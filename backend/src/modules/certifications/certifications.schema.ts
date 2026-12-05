
import { z } from "zod";

export const certificationsQuerySchema = z.object({
  institution: z.string().trim().min(1).max(100).optional(),
});

const certificationFields = {
  title: z.string().trim().min(2).max(200),
  institution: z.string().trim().min(2).max(150),
  issueDate: z.coerce.date().nullable().optional(),
  credentialUrl: z.string().trim().url().nullable().optional(),
  imageUrl: z.string().trim().url().nullable().optional(),
};

export const createCertificationSchema = z.object(
  certificationFields
);

export const updateCertificationSchema = z
  .object({
    title: z.string().trim().min(2).max(200).optional(),
    institution: z.string().trim().min(2).max(150).optional(),
    issueDate: z.coerce.date().nullable().optional(),
    credentialUrl: z.string().trim().url().nullable().optional(),
    imageUrl: z.string().trim().url().nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debes proporcionar al menos un campo para actualizar.",
  });

export const certificationIdSchema = z.object({
  id: z.string().uuid(),
});

export type CreateCertificationInput = z.infer<
  typeof createCertificationSchema
>;

export type UpdateCertificationInput = z.infer<
  typeof updateCertificationSchema
>;
