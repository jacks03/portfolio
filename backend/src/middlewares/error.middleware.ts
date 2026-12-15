import type { Request, Response, NextFunction } from "express";

import { AppError } from "../shared/errors/app-error.js";
import { logger } from "../config/logger.js";
import { env } from "../config/env.js";
import { Prisma } from "@prisma/client";

export function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (res.headersSent) {
    _next(error);
    return;
  }

  const isOperational = error instanceof AppError;

  const isPrismaError = error instanceof Prisma.PrismaClientKnownRequestError;

  const statusCode = isOperational
    ? error.statusCode
    : isPrismaError && error.code === "P2025"
      ? 404
      : isPrismaError && error.code === "P2002"
        ? 409
        : 500;

  const code = isOperational
    ? error.code
    : isPrismaError && error.code === "P2025"
      ? "RESOURCE_NOT_FOUND"
      : isPrismaError && error.code === "P2002"
        ? "RESOURCE_ALREADY_EXISTS"
        : "INTERNAL_SERVER_ERROR";

  const message = isOperational
    ? error.message
    : isPrismaError && error.code === "P2025"
      ? "El recurso solicitado no existe."
      : isPrismaError && error.code === "P2002"
        ? "El recurso ya existe."
        : env.NODE_ENV !== "production"
          ? error.message
          : "Ha ocurrido un error interno.";

  if (statusCode >= 500) {
    logger.error({ err: error }, "Error interno del servidor");
  } else {
    logger.warn({ code, message }, "Error de solicitud");
  }

  res.status(statusCode).json({
  success: false,
  error: {
    code,
    message,
    ...(env.NODE_ENV !== "production" && {
      stack: error.stack,
    }),
  },
});
}
