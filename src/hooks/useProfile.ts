import { useCallback, useEffect, useState } from "react";
import { fetchProfile } from "../api/profile";
import type { Profile } from "../types/profile";

export function useProfile(sessionId: string) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setProfile(await fetchProfile(sessionId));
    } catch {
      setError("Impossible de charger le récapitulatif. Réessayez.");
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    void load();
  }, [load]);

  return { profile, loading, error, retry: load };
}
