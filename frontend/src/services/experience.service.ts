import api from "./api";

export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  positionOrder: number;
}

interface ExperiencesResponse {
  data: Experience[];
}

export interface CreateExperienceInput {
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  positionOrder: number;
}

export const getExperiences = async (
  current?: boolean
): Promise<Experience[]> => {
  const response = await api.get<ExperiencesResponse>("/experience", {
    params: current === undefined ? {} : { current },
  });


  return response.data.data;
};

export const getAllExperiences = async (): Promise<Experience[]> => {
  const response = await api.get<ExperiencesResponse>(
    "/experience/admin/all",
  );

  return response.data.data;
};

export const createExperience = async (
  data: CreateExperienceInput
): Promise<Experience> => {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: Experience;
  }>("/experience", data);

  return response.data.data;
};

export const updateExperience = async (
  id: string,
  data: Partial<CreateExperienceInput>
): Promise<Experience> => {
  const response = await api.patch<{
    success: boolean;
    message: string;
    data: Experience;
  }>(`/experience/${id}`, data);

  return response.data.data;
};

export const deleteExperience = async (id: string): Promise<void> => {
  await api.delete(`/experience/${id}`);
};