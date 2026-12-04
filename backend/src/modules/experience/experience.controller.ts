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
  try {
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
  } catch (error) {
    console.error("Error al obtener experiencias:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const getAllExperiences = async (
  _req: Request,
  res: Response
) => {
  try {
    const experiences = await getAllExperiencesService();

    return res.status(200).json({
      data: experiences,
    });
  } catch (error) {
    console.error("Error al obtener todas las experiencias:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const getExperience = async (
  req: Request,
  res: Response
) => {
  try {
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
  } catch (error) {
    console.error("Error al obtener experiencia:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const createExperience = async (
  req: Request,
  res: Response
) => {
  try {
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
  } catch (error) {
    console.error("Error al crear experiencia:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const updateExperience = async (
  req: Request,
  res: Response
) => {
  try {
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

    const experience = await updateExperienceService(
      params.data.id,
      body.data
    );

    return res.status(200).json({
      message: "Experiencia actualizada correctamente.",
      data: experience,
    });
  } catch (error) {
    console.error("Error al actualizar experiencia:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};

export const deleteExperience = async (
  req: Request,
  res: Response
) => {
  try {
    const params = experienceIdSchema.safeParse(req.params);

    if (!params.success) {
      return res.status(400).json({
        message: "ID de experiencia inválido.",
        errors: params.error.flatten(),
      });
    }

    const existingExperience = await getExperienceById(params.data.id);

    if (!existingExperience) {
      return res.status(404).json({
        message: "Experiencia no encontrada.",
      });
    }

    await deleteExperienceService(params.data.id);

    return res.status(200).json({
      message: "Experiencia eliminada correctamente.",
    });
  } catch (error) {
    console.error("Error al eliminar experiencia:", error);

    return res.status(500).json({
      message: "Error interno del servidor.",
    });
  }
};