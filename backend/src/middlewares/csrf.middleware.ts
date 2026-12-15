
import type { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";

const unsafeMethods = ["POST", "PUT", "PATCH", "DELETE"];

export const csrfProtection = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (!unsafeMethods.includes(req.method)) {
    next();
    return;
  }

  const origin = req.get("origin");
  const csrfHeader = req.get("x-csrf-protection");

  if (origin !== env.FRONTEND_URL || csrfHeader !== "1") {
    res.status(403).json({
      success: false,
      message: "Solicitud no autorizada.",
      code: "CSRF_VALIDATION_FAILED",
    });
    return;
  }

  next();
};
