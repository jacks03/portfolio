
import { z } from "zod";


export const createContactSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(150),
    subject: z.string().trim().max(150).optional(),
    message: z.string().trim().min(10).max(3000),
  })
  .strict();

export const contactQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    status: z.enum(["UNREAD", "READ", "REPLIED"]).optional(),
  })
  .strict();

export const contactIdSchema = z
  .object({
    id: z.string().uuid(),
  })
  .strict();

export const updateContactStatusSchema = z
  .object({
    status: z.enum(["UNREAD", "READ", "REPLIED"]),
  })
  .strict();


export type CreateContactInput = z.infer<typeof createContactSchema>;
export type ContactQueryInput = z.infer<typeof contactQuerySchema>;
export type UpdateContactStatusInput = z.infer<
  typeof updateContactStatusSchema
>;
