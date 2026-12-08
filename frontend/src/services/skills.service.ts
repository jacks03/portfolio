
import api from "./api";

export interface Skill {
  id: string;
  name: string;
  category: string;
  icon: string | null;
  position: number;
}

export interface SkillsResponse {
  success: boolean;
  data: Skill[];
}

export const getSkills = async (): Promise<SkillsResponse> => {
  const response = await api.get<SkillsResponse>("/skills");

  return response.data;
};
