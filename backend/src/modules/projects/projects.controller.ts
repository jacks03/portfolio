
import type { Request, Response } from "express";

import {
  projectsQuerySchema,
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
} from "./projects.schema.js";

import {
  getPublishedProjects,
  getAllProjects as getAllProjectsService,
  getProjectById,
  createProject as createProjectService,
  updateProject as updateProjectService,
  deleteProject as deleteProjectService,
} from "./projects.service.js";


// GET /projects
export const getProjects = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = projectsQuerySchema.safeParse(req.query);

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

  const result = await getPublishedProjects(validation.data);

  res.status(200).json({
    success: true,
    data: result.projects,
    pagination: result.pagination,
  });
};

// GET /projects/admin
export const getAllProjects = async (
  _req: Request,
  res: Response
): Promise<void> => {
  const projects = await getAllProjectsService();

  res.status(200).json({
    success: true,
    data: projects,
  });
};

// GET /projects/admin/:id
export const getProject = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = projectIdSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "El ID del proyecto no es válido.",
    });
    return;
  }

  const project = await getProjectById(validation.data.id);

  if (!project) {
    res.status(404).json({
      success: false,
      message: "El proyecto no existe.",
    });
    return;
  }

  res.status(200).json({
    success: true,
    data: project,
  });
};

// POST /projects
export const createProject = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = createProjectSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Los datos del proyecto no son válidos.",
      details: validation.error.flatten(),
    });
    return;
  }

  const project = await createProjectService(validation.data);

  res.status(201).json({
    success: true,
    message: "Proyecto creado correctamente.",
    data: project,
  });
};

// PATCH /projects/:id
export const updateProject = async (
  req: Request,
  res: Response
): Promise<void> => {
  const paramsValidation = projectIdSchema.safeParse(req.params);
  const bodyValidation = updateProjectSchema.safeParse(req.body);

  if (!paramsValidation.success || !bodyValidation.success) {
    res.status(400).json({
      success: false,
      message: "Los datos para actualizar el proyecto no son válidos.",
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

  const project = await updateProjectService(
    paramsValidation.data.id,
    bodyValidation.data
  );

  res.status(200).json({
    success: true,
    message: "Proyecto actualizado correctamente.",
    data: project,
  });
};

// DELETE /projects/:id
export const deleteProject = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = projectIdSchema.safeParse(req.params);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "El ID del proyecto no es válido.",
    });
    return;
  }

  await deleteProjectService(validation.data.id);

  res.status(200).json({
    success: true,
    message: "Proyecto eliminado correctamente.",
  });
};
