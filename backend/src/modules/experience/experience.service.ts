import { prisma } from "../../config/database.js";
import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from "./experience.schema.js";

export const getExperiences = async (current?: boolean) => {
  return prisma.experience.findMany({
    where: {
      ...(current !== undefined ? { current } : {}),
    },
    orderBy: [
      { positionOrder: "asc" },
      { startDate: "desc" },
    ],
  });
};

export const getAllExperiences = async () => {
  return prisma.experience.findMany({
    orderBy: [
      { positionOrder: "asc" },
      { startDate: "desc" },
    ],
  });
};

export const getExperienceById = async (id: string) => {
  return prisma.experience.findUnique({
    where: { id },
  });
};

export const createExperience = async (
  data: CreateExperienceInput
) => {
  return prisma.experience.create({
    data,
  });
};

export const updateExperience = async (
  id: string,
  data: UpdateExperienceInput
) => {
  return prisma.experience.update({
    where: { id },
    data,
  });
};

export const deleteExperience = async (id: string) => {
  return prisma.experience.delete({
    where: { id },
  });
};