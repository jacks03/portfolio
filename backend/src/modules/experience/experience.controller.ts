import type { Request, Response } from "express";

import {
  experienceQuerySchema,
  createExperienceSchema,
  updateExperienceSchema,
  experienceIdSchema,
} from "./experience.schema.js";

import {
  getExperiences,
  getAllExperiences as getAllExperiencesService,
  getExperienceById,
  createExperience as createExperienceService,
  updateExperience as updateExperienceService,
  deleteExperience as deleteExperienceService,
} from "./experience.service.js";

export const getExperiencesController = async (
  req: Request,
  res: Response
) => {
  const query = experienceQuerySchema.safeParse(req.query);

  if (!query.success) {
    return res.status(400).json({
      message: "Parámetros de consulta inválidos.",
      errors: query.error.flatten(),
    });
  }

  const current =
    query.data.current === undefined
      ? undefined
      : query.data.current === "true";

  const experiences = await getExperiences(current);

  return res.status(200).json({
    data: experiences,
  });
};

export const getAllExperiences = async (
  _req: Request,
  res: Response
) => {
  const experiences = await getAllExperiencesService();

  return res.status(200).json({
    data: experiences,
  });
};

export const getExperience = async (req: Request, res: Response) => {
  const params = experienceIdSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID de experiencia inválido.",
      errors: params.error.flatten(),
    });
  }

  const experience = await getExperienceById(params.data.id);

  if (!experience) {
    return res.status(404).json({
      message: "Experiencia no encontrada.",
    });
  }

  return res.status(200).json({
    data: experience,
  });
};

export const createExperience = async (req: Request, res: Response) => {
  const body = createExperienceSchema.safeParse(req.body);

  if (!body.success) {
    return res.status(400).json({
      message: "Datos de experiencia inválidos.",
      errors: body.error.flatten(),
    });
  }

  const experience = await createExperienceService(body.data);

  return res.status(201).json({
    message: "Experiencia creada correctamente.",
    data: experience,
  });
};

export const updateExperience = async (req: Request, res: Response) => {
  const params = experienceIdSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID de experiencia inválido.",
      errors: params.error.flatten(),
    });
  }

  const body = updateExperienceSchema.safeParse(req.body);

  if (!body.success) {
    return res.status(400).json({
      message: "Datos de actualización inválidos.",
      errors: body.error.flatten(),
    });
  }

  const existingExperience = await getExperienceById(params.data.id);

  if (!existingExperience) {
    return res.status(404).json({
      message: "Experiencia no encontrada.",
    });
  }

  const updatedCurrent = body.data.current ?? existingExperience.current;

  const updatedStartDate =
    body.data.startDate ?? existingExperience.startDate;

  const updatedEndDate =
    body.data.endDate !== undefined
      ? body.data.endDate
      : existingExperience.endDate;

  // Una experiencia actual no debe tener fecha de finalización.
  if (updatedCurrent && updatedEndDate !== null) {
    return res.status(400).json({
      success: false,
      message: "Una experiencia actual no debe tener fecha de finalización.",
    });
  }

  // La fecha de finalización no puede ser anterior al inicio.
  if (updatedEndDate !== null && updatedEndDate < updatedStartDate) {
    return res.status(400).json({
      success: false,
      message:
        "La fecha de finalización no puede ser anterior a la fecha de inicio.",
    });
  }

  const experience = await updateExperienceService(params.data.id, body.data);

  return res.status(200).json({
    message: "Experiencia actualizada correctamente.",
    data: experience,
  });
};

export const deleteExperience = async (req: Request, res: Response) => {
  const params = experienceIdSchema.safeParse(req.params);

  if (!params.success) {
    return res.status(400).json({
      message: "ID de experiencia inválido.",
      errors: params.error.flatten(),
    });
  }

  await deleteExperienceService(params.data.id);

  return res.status(200).json({
    message: "Experiencia eliminada correctamente.",
  });
};
