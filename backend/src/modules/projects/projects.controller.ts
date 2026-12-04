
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

// Manejar errores de Prisma
const handleError = (res: Response, error: unknown): void => {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? error.code
      : undefined;

  if (code === "P2002") {
    res.status(409).json({
      success: false,
      message: "Ya existe un proyecto con ese slug.",
    });
    return;
  }

  if (code === "P2025") {
    res.status(404).json({
      success: false,
      message: "El proyecto no existe.",
    });
    return;
  }

  res.status(500).json({
    success: false,
    message: "Error interno del servidor.",
  });
};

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

  try {
    const result = await getPublishedProjects(validation.data);

    res.status(200).json({
      success: true,
      data: result.projects,
      pagination: result.pagination,
    });
  } catch (error) {
    handleError(res, error);
  }
};

// GET /projects/admin
export const getAllProjects = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const projects = await getAllProjectsService();

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    handleError(res, error);
  }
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

  try {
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
  } catch (error) {
    handleError(res, error);
  }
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

  try {
    const project = await createProjectService(validation.data);

    res.status(201).json({
      success: true,
      message: "Proyecto creado correctamente.",
      data: project,
    });
  } catch (error) {
    handleError(res, error);
  }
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

  try {
    const project = await updateProjectService(
      paramsValidation.data.id,
      bodyValidation.data
    );

    res.status(200).json({
      success: true,
      message: "Proyecto actualizado correctamente.",
      data: project,
    });
  } catch (error) {
    handleError(res, error);
  }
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

  try {
    await deleteProjectService(validation.data.id);

    res.status(200).json({
      success: true,
      message: "Proyecto eliminado correctamente.",
    });
  } catch (error) {
    handleError(res, error);
  }
};
