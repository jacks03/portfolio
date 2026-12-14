
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { AppError } from "../shared/errors/app-error.js";
import { logger } from "../config/logger.js";
import { env } from "../config/env.js";

export function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (res.headersSent) {
    _next(error);
    return;
  }

  const isOperational = error instanceof AppError;

  const statusCode = isOperational
    ? error.statusCode
    : 500;

  const code = isOperational
    ? error.code
    : "INTERNAL_SERVER_ERROR";

  if (statusCode >= 500) {
    logger.error(
      { err: error },
      "Error interno del servidor"
    );
  } else {
    logger.warn(
      { code, message: error.message },
      "Error de solicitud"
    );
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message:
        isOperational || env.NODE_ENV !== "production"
          ? error.message
          : "Ha ocurrido un error interno.",
      ...(env.NODE_ENV !== "production" && {
        stack: error.stack,
      }),
    },
  });
}
