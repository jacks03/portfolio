
import type { Request, Response } from "express";
import { env } from "../../config/env.js";
import { loginSchema } from "./auth.schema.js";
import { loginUser } from "./auth.service.js";

const getCookieMaxAge = (expiresIn: string): number => {
  const match = expiresIn.match(/^([1-9]\d*)(s|m|h|d)$/);

  if (!match) {
    throw new Error("Formato de expiración JWT inválido.");
  }

  const value = Number(match[1]);
  const unit = match[2];

  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return value * multipliers[unit];
};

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

  const result = await loginUser(validation.data);

  if (!result) {
    res.status(401).json({
      success: false,
      message: "Correo o contraseña incorrectos.",
    });
    return;
  }

  res.cookie(env.COOKIE_NAME, result.token, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
    maxAge: getCookieMaxAge(env.JWT_EXPIRES_IN),
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Inicio de sesión exitoso.",
    data: {
      user: result.user,
    },
  });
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


export const logout = (
  _req: Request,
  res: Response
): void => {
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Sesión cerrada correctamente.",
  });
};
