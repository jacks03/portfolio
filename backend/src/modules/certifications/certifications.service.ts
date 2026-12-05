
import { prisma } from "../../config/database.js";

import type {
  CreateCertificationInput,
  UpdateCertificationInput,
} from "./certifications.schema.js";

export const getCertifications = async (
  institution?: string
) => {
  return prisma.certification.findMany({
    where: {
      ...(institution ? { institution } : {}),
    },
    orderBy: {
      issueDate: "desc",
    },
  });
};

export const getAllCertifications = async () => {
  return prisma.certification.findMany({
    orderBy: {
      issueDate: "desc",
    },
  });
};

export const getCertificationById = async (id: string) => {
  return prisma.certification.findUnique({
    where: { id },
  });
};

export const createCertification = async (
  data: CreateCertificationInput
) => {
  return prisma.certification.create({
    data,
  });
};

export const updateCertification = async (
  id: string,
  data: UpdateCertificationInput
) => {
  return prisma.certification.update({
    where: { id },
    data,
  });
};

export const deleteCertification = async (id: string) => {
  return prisma.certification.delete({
    where: { id },
  });
};
