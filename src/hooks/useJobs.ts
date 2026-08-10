import { useCallback, useEffect, useState } from "react";
import { fetchAllJobs } from "../api/jobs";
import type { Job } from "../types/job";

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setJobs(await fetchAllJobs());
    } catch {
      setError("Impossible de charger les offres. Vérifiez votre connexion et réessayez.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { jobs, loading, error, retry: load };
}
