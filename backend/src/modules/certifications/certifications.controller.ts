
import type { Request, Response } from "express";

import {
  certificationsQuerySchema,
  createCertificationSchema,
  updateCertificationSchema,
  certificationIdSchema,
} from "./certifications.schema.js";

import {
  getCertifications,
  getAllCertifications as getAllCertificationsService,
  getCertificationById,
  createCertification as createCertificationService,
  updateCertification as updateCertificationService,
  deleteCertification as deleteCertificationService,
} from "./certifications.service.js";

export const getCertificationsController = async (
  req: Request,
  res: Response
) => {
  try {
    const query = certificationsQuerySchema.safeParse(req.query);

    if (!query.success) {
      return res.status(400).json({
        message: "Parámetros de consulta inválidos.",
        errors: query.error.flatten(),
      });
    }

    const certifications = await getCertifications(
      query.data.institution
    );

    return res.status(200).json({
      data: certifications,
    });
  } catch (error) {
    console.error("Error al obtener certificaciones:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const getAllCertifications = async (
  _req: Request,
  res: Response
) => {
  try {
    const certifications = await getAllCertificationsService();

    return res.status(200).json({
      data: certifications,
    });
  } catch (error) {
    console.error("Error al obtener todas las certificaciones:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const getCertification = async (
  req: Request,
  res: Response
) => {
  try {
    const params = certificationIdSchema.safeParse(req.params);

    if (!params.success) {
      return res.status(400).json({
        message: "ID de certificación inválido.",
        errors: params.error.flatten(),
      });
    }

    const certification = await getCertificationById(params.data.id);

    if (!certification) {
      return res.status(404).json({
        message: "Certificación no encontrada.",
      });
    }

    return res.status(200).json({
      data: certification,
    });
  } catch (error) {
    console.error("Error al obtener certificación:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const createCertification = async (
  req: Request,
  res: Response
) => {
  try {
    const body = createCertificationSchema.safeParse(req.body);

    if (!body.success) {
      return res.status(400).json({
        message: "Datos de certificación inválidos.",
        errors: body.error.flatten(),
      });
    }

    const certification = await createCertificationService(body.data);

    return res.status(201).json({
      message: "Certificación creada correctamente.",
      data: certification,
    });
  } catch (error) {
    console.error("Error al crear certificación:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const updateCertification = async (
  req: Request,
  res: Response
) => {
  try {
    const params = certificationIdSchema.safeParse(req.params);

    if (!params.success) {
      return res.status(400).json({
        message: "ID de certificación inválido.",
        errors: params.error.flatten(),
      });
    }

    const body = updateCertificationSchema.safeParse(req.body);

    if (!body.success) {
      return res.status(400).json({
        message: "Datos de actualización inválidos.",
        errors: body.error.flatten(),
      });
    }

    const existingCertification = await getCertificationById(
      params.data.id
    );

    if (!existingCertification) {
      return res.status(404).json({
        message: "Certificación no encontrada.",
      });
    }

    const certification = await updateCertificationService(
      params.data.id,
      body.data
    );

    return res.status(200).json({
      message: "Certificación actualizada correctamente.",
      data: certification,
    });
  } catch (error) {
    console.error("Error al actualizar certificación:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const deleteCertification = async (
  req: Request,
  res: Response
) => {
  try {
    const params = certificationIdSchema.safeParse(req.params);

    if (!params.success) {
      return res.status(400).json({
        message: "ID de certificación inválido.",
        errors: params.error.flatten(),
      });
    }

    const existingCertification = await getCertificationById(
      params.data.id
    );

    if (!existingCertification) {
      return res.status(404).json({
        message: "Certificación no encontrada.",
      });
    }

    await deleteCertificationService(params.data.id);

    return res.status(200).json({
      message: "Certificación eliminada correctamente.",
    });
  } catch (error) {
    console.error("Error al eliminar certificación:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};
