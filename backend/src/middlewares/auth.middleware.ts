
import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/env.js";
import { prisma } from "../config/database.js";

export const authenticateToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const token = req.cookies?.[env.COOKIE_NAME];

  if (!token || typeof token !== "string") {
    res.status(401).json({
      success: false,
      message: "No estás autenticado.",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: "kjaris-portfolio-api",
      audience: "kjaris-portfolio-admin",
    }) as JwtPayload;

    if (typeof decoded.sub !== "string" || decoded.role !== "ADMIN") {
      res.status(403).json({
        success: false,
        message: "No tienes permisos para acceder.",
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.sub,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    if (!user || user.role !== "ADMIN") {
      res.status(401).json({
        success: false,
        message: "Usuario no válido o sin permisos.",
      });
      return;
    }

    res.locals.user = user;

    next();
  } catch {
    res.status(401).json({
      success: false,
      message: "Token inválido o expirado.",
    });
  }
};
