
import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("El correo electrónico no es válido")
    .max(150),

  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(100),
});

export type LoginInput = z.infer<typeof loginSchema>;
