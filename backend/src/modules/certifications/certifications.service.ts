
import { prisma } from "../../config/database.js";

interface CertificationsQuery {
  institution?: string;
}

export const getCertifications = async (
  query: CertificationsQuery
) => {
  return prisma.certification.findMany({
    where: query.institution
      ? {
          institution: {
            contains: query.institution,
            mode: "insensitive",
          },
        }
      : undefined,
    orderBy: {
      issueDate: "desc",
    },
  });
};
