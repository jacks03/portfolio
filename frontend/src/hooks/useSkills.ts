
import { useEffect, useState } from "react";
import {
  getSkills,
  type Skill,
} from "../services/skills.service";

export const useSkills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getSkills();
        setSkills(response.data);
      } catch {
        setError("No se pudieron cargar las habilidades.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return {
    skills,
    loading,
    error,
  };
};
