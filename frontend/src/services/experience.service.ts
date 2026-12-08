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

export const getExperiences = async (
  current?: boolean
): Promise<Experience[]> => {
  const response = await api.get<ExperiencesResponse>("/experience", {
    params: current === undefined ? {} : { current },
  });

  return response.data.data;
};