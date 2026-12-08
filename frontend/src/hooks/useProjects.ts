
import { useEffect, useState } from "react";
import {
  getProjects,
  type Project,
  type ProjectsPagination,
} from "../services/projects.service";

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [pagination, setPagination] = useState<ProjectsPagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getProjects();

        setProjects(response.data);
        setPagination(response.pagination);
      } catch {
        setError("No se pudieron cargar los proyectos.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return {
    projects,
    pagination,
    loading,
    error,
  };
};
