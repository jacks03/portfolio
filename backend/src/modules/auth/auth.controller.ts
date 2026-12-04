
import type { Request, Response } from "express";
import { loginSchema } from "./auth.schema.js";
import { loginUser } from "./auth.service.js";

export const login = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = loginSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Datos de inicio de sesión inválidos.",
      errors: validation.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const result = await loginUser(validation.data);

    if (!result) {
      res.status(401).json({
        success: false,
        message: "Correo o contraseña incorrectos.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Inicio de sesión exitoso.",
      data: result,
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Error interno del servidor.",
    });
  }
};

export const getCurrentUser = async (
  _req: Request,
  res: Response
): Promise<void> => {
  res.status(200).json({
    success: true,
    message: "Usuario autenticado.",
    data: res.locals.user,
  });
};