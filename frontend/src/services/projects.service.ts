
import api from "./api";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
  technologies: string[];
  featured: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectsPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProjectsResponse {
  success: boolean;
  data: Project[];
  pagination: ProjectsPagination;
}

export interface CreateProjectInput {
  title: string;
  slug: string;
  description: string;
  imageUrl?: string | null;
  githubUrl?: string | null;
  demoUrl?: string | null;
  technologies: string[];
  featured: boolean;
  published: boolean;
}

export const getProjects = async (
  page = 1,
  limit = 10
): Promise<ProjectsResponse> => {
  const response = await api.get<ProjectsResponse>("/projects", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};

export const getAllProjects = async (): Promise<ProjectsResponse> => {
  const response = await api.get<ProjectsResponse>("/projects/admin");

  return response.data;
};

export const createProject = async (
  data: CreateProjectInput
): Promise<Project> => {
  const response = await api.post<{
    success: boolean;
    message: string;
    data: Project;
  }>("/projects", data);

  return response.data.data;
};

export const updateProject = async (
  id: string,
  data: Partial<CreateProjectInput>
): Promise<Project> => {
  const response = await api.patch<{
    success: boolean;
    message: string;
    data: Project;
  }>(`/projects/${id}`, data);

  return response.data.data;
};

export const deleteProject = async (id: string): Promise<void> => {
  await api.delete(`/projects/${id}`);
};