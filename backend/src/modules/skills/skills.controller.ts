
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

  const skills = await getSkills(validation.data);

  res.status(200).json({
    success: true,
    data: skills,
  });
};

// GET /skills/admin
export const getAllSkills = async (
  _req: Request,
  res: Response
): Promise<void> => {
  const skills = await getAllSkillsService();

  res.status(200).json({
    success: true,
    data: skills,
  });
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

  const skill = await createSkillService(validation.data);

  res.status(201).json({
    success: true,
    message: "Habilidad creada correctamente.",
    data: skill,
  });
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

  const skill = await updateSkillService(
    paramsValidation.data.id,
    bodyValidation.data
  );

  res.status(200).json({
    success: true,
    message: "Habilidad actualizada correctamente.",
    data: skill,
  });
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

  await deleteSkillService(validation.data.id);

  res.status(200).json({
    success: true,
    message: "Habilidad eliminada correctamente.",
  });
};