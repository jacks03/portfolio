
import { prisma } from "../../config/database.js";
import type {
  CreateSkillInput,
  UpdateSkillInput,
} from "./skills.schema.js";

interface SkillsQuery {
  category?: string;
}

// Obtener habilidades públicas
export const getSkills = async (query: SkillsQuery) => {
  return prisma.skill.findMany({
    where: query.category
      ? {
          category: {
            equals: query.category,
            mode: "insensitive",
          },
        }
      : undefined,
    orderBy: [
      { category: "asc" },
      { position: "asc" },
      { name: "asc" },
    ],
  });
};

// Obtener todas las habilidades para administración
export const getAllSkills = async () => {
  return prisma.skill.findMany({
    orderBy: [
      { category: "asc" },
      { position: "asc" },
      { name: "asc" },
    ],
  });
};

// Obtener habilidad por ID
export const getSkillById = async (id: string) => {
  return prisma.skill.findUnique({
    where: { id },
  });
};

// Crear habilidad
export const createSkill = async (data: CreateSkillInput) => {
  return prisma.skill.create({
    data,
  });
};

// Actualizar habilidad
export const updateSkill = async (
  id: string,
  data: UpdateSkillInput
) => {
  return prisma.skill.update({
    where: { id },
    data,
  });
};

// Eliminar habilidad
export const deleteSkill = async (id: string) => {
  return prisma.skill.delete({
    where: { id },
  });
};
