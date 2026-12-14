
import { z } from "zod";

export const projectsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});


const projectFields = {
  title: z.string().trim().min(3).max(150),

  slug: z
    .string()
    .trim()
    .min(3)
    .max(150)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  description: z.string().trim().min(10).max(5000),

  imageUrl: z
    .string()
    .url()
    .refine((url) => /^https?:\/\//i.test(url))
    .nullable()
    .optional(),

  githubUrl: z
    .string()
    .url()
    .refine((url) => /^https?:\/\//i.test(url))
    .nullable()
    .optional(),

  demoUrl: z
    .string()
    .url()
    .refine((url) => /^https?:\/\//i.test(url))
    .nullable()
    .optional(),

  technologies: z
    .array(z.string().trim().min(1).max(50))
    .max(30)
    .default([]),

  featured: z.boolean().default(false),

  published: z.boolean().default(false),
};


export const createProjectSchema = z.object(projectFields);

export const updateProjectSchema = z
  .object(projectFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "Debes proporcionar al menos un campo para actualizar." }
  );

export const projectIdSchema = z.object({
  id: z.string().uuid(),
});

export type ProjectsQuery = z.infer<typeof projectsQuerySchema>;
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
