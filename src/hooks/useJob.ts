import { useCallback, useEffect, useState } from "react";
import { fetchJob } from "../api/jobs";
import type { Job } from "../types/job";

export function useJob(jobId: string) {
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setJob(await fetchJob(jobId));
    } catch {
      setError("Impossible de charger cette offre. Vérifiez le lien ou réessayez.");
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    void load();
  }, [load]);

  return { job, loading, error, retry: load };
}
