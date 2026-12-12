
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

export interface CreateSkillInput {
  name: string;
  category: string;
  icon?: string | null;
  position: number;
}

export const getSkills = async (): Promise<SkillsResponse> => {
  const response = await api.get<SkillsResponse>("/skills");

  return response.data;
};

export const getAllSkills = async (): Promise<SkillsResponse> => {
  const response = await api.get<SkillsResponse>("/skills/admin");

  return response.data;
};

export const createSkill = async (
  data: CreateSkillInput
): Promise<Skill> => {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: Skill;
  }>("/skills", data);

  return response.data.data;
};

export const updateSkill = async (
  id: string,
  data: Partial<CreateSkillInput>
): Promise<Skill> => {
  const response = await api.patch<{
    success: boolean;
    message: string;
    data: Skill;
  }>(`/skills/${id}`, data);

  return response.data.data;
};

export const deleteSkill = async (id: string): Promise<void> => {
  await api.delete(`/skills/${id}`);
};