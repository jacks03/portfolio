
import { prisma } from "../../config/database.js";
import type {
  ProjectsQuery,
  CreateProjectInput,
  UpdateProjectInput,
} from "./projects.schema.js";

// Obtener proyectos publicados
export const getPublishedProjects = async (query: ProjectsQuery) => {
  const { page, limit } = query;

  const where = {
    published: true,
  };

  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where,
      orderBy: [
        { featured: "desc" },
        { createdAt: "desc" },
      ],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.project.count({ where }),
  ]);

  return {
    projects,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// Obtener todos los proyectos (administrador)
export const getAllProjects = async () => {
  return prisma.project.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Obtener proyecto por ID
export const getProjectById = async (id: string) => {
  return prisma.project.findUnique({
    where: { id },
  });
};

// Crear proyecto
export const createProject = async (data: CreateProjectInput) => {
  return prisma.project.create({
    data,
  });
};

// Actualizar proyecto
export const updateProject = async (
  id: string,
  data: UpdateProjectInput
) => {
  return prisma.project.update({
    where: { id },
    data,
  });
};

// Eliminar proyecto
export const deleteProject = async (id: string) => {
  return prisma.project.delete({
    where: { id },
  });
};
