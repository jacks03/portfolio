
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../shared/errors/app-error.js";

export function notFoundMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  next(
    new AppError(
      `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
      404,
      "ROUTE_NOT_FOUND"
    )
  );
}
