
import api from "./api";

export interface Certification {
  id: string;
  title: string;
  institution: string;
  issueDate: string;
  credentialUrl: string | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

interface CertificationsResponse {
  data: Certification[];
}

export const getCertifications = async (): Promise<Certification[]> => {
  const response = await api.get<CertificationsResponse>("/certifications");

  return response.data.data;
};
