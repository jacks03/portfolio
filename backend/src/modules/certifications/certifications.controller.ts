
import type { Request, Response } from "express";
import { certificationsQuerySchema } from "./certifications.schema.js";
import { getCertifications } from "./certifications.service.js";

export const getCertificationsController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = certificationsQuerySchema.safeParse(req.query);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Los parámetros de consulta no son válidos.",
        details: validation.error.flatten(),
      },
    });
    return;
  }

  const certifications = await getCertifications(validation.data);

  res.status(200).json({
    success: true,
    data: certifications,
  });
};
