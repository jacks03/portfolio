import { useEffect, useState } from "react";
import {
  getExperiences,
  type Experience,
} from "../services/experience.service";

export const useExperience = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getExperiences();
        setExperiences(data);
      } catch {
        setError("No se pudieron cargar las experiencias laborales.");
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  return {
    experiences,
    loading,
    error,
  };
};