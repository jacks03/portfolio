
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

export interface CreateCertificationInput {
  title: string;
  institution: string;
  issueDate: string;
  credentialUrl?: string | null;
  imageUrl?: string | null;
}

export const getCertifications = async (): Promise<Certification[]> => {
  const response = await api.get<CertificationsResponse>("/certifications");

  return response.data.data;
};

export const getAllCertifications = async (): Promise<Certification[]> => {
  const response = await api.get<CertificationsResponse>(
    "/certifications/admin/all",
  );

  return response.data.data;
};

export const createCertification = async (
  data: CreateCertificationInput
): Promise<Certification> => {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: Certification;
  }>("/certifications", data);

  return response.data.data;
};

export const updateCertification = async (
  id: string,
  data: Partial<CreateCertificationInput>
): Promise<Certification> => {
  const response = await api.patch<{
    success: boolean;
    message: string;
    data: Certification;
  }>(`/certifications/${id}`, data);

  return response.data.data;
};

export const deleteCertification = async (id: string): Promise<void> => {
  await api.delete(`/certifications/${id}`);
};