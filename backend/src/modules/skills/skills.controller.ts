
import type { Request, Response } from "express";

import {
  skillsQuerySchema,
  createSkillSchema,
  updateSkillSchema,
  skillIdSchema,
} from "./skills.schema.js";

import {
  getSkills,
  getAllSkills as getAllSkillsService,
  getSkillById,
  createSkill as createSkillService,
  updateSkill as updateSkillService,
  deleteSkill as deleteSkillService,
} from "./skills.service.js";

const handleError = (res: Response, error: unknown): void => {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? error.code
      : undefined;

  if (code === "P2002") {
    res.status(409).json({
      success: false,
      message: "Esta habilidad ya existe en esa categoría.",
    });
    return;
  }

  if (code === "P2025") {
    res.status(404).json({
      success: false,
      message: "La habilidad no existe.",
    });
    return;
  }

  res.status(500).json({
    success: false,
    message: "Error interno del servidor.",
  });
};

// GET /skills
export const getSkillsController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = skillsQuerySchema.safeParse(req.query);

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

  try {
    const skills = await getSkills(validation.data);

    res.status(200).json({
      success: true,
      data: skills,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET /skills/admin
export const getAllSkills = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const skills = await getAllSkillsService();

    res.status(200).json({
      success: true,
      data: skills,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET /skills/admin/:id
export const getSkill = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = skillIdSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "El ID de la habilidad no es válido.",
    });
    return;
  }

  try {
    const skill = await getSkillById(validation.data.id);

    if (!skill) {
      res.status(404).json({
        success: false,
        message: "La habilidad no existe.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: skill,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// POST /skills
export const createSkill = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = createSkillSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Los datos de la habilidad no son válidos.",
      details: validation.error.flatten(),
    });
    return;
  }

  try {
    const skill = await createSkillService(validation.data);

    res.status(201).json({
      success: true,
      message: "Habilidad creada correctamente.",
      data: skill,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// PATCH /skills/:id
export const updateSkill = async (
  req: Request,
  res: Response
): Promise<void> => {
  const paramsValidation = skillIdSchema.safeParse(req.params);
  const bodyValidation = updateSkillSchema.safeParse(req.body);

  if (!paramsValidation.success || !bodyValidation.success) {
    res.status(400).json({
      success: false,
      message: "Los datos para actualizar la habilidad no son válidos.",
      details: {
        params: paramsValidation.success
          ? undefined
          : paramsValidation.error.flatten(),
        body: bodyValidation.success
          ? undefined
          : bodyValidation.error.flatten(),
      },
    });
    return;
  }

  try {
    const skill = await updateSkillService(
      paramsValidation.data.id,
      bodyValidation.data
    );

    res.status(200).json({
      success: true,
      message: "Habilidad actualizada correctamente.",
      data: skill,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// DELETE /skills/:id
export const deleteSkill = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = skillIdSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "El ID de la habilidad no es válido.",
    });
    return;
  }

  try {
    await deleteSkillService(validation.data.id);

    res.status(200).json({
      success: true,
      message: "Habilidad eliminada correctamente.",
    });
  } catch (error) {
    handleError(res, error);
  }
};
