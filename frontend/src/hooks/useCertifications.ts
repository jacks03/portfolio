
import { useEffect, useState } from "react";
import {
  getCertifications,
  type Certification,
} from "../services/certifications.service";

export const useCertifications = () => {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCertifications = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getCertifications();
        setCertifications(data);
      } catch {
        setError("No se pudieron cargar las certificaciones.");
      } finally {
        setLoading(false);
      }
    };

    fetchCertifications();
  }, []);

  return {
    certifications,
    loading,
    error,
  };
};
