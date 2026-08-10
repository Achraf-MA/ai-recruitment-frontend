import { useCallback, useEffect, useState } from "react";
import { getSessionState } from "../api/chatApi";
import { isSubmitted, markSubmitted, peekSessionId } from "../utils/session";

export type ApplyScreen = "intro" | "chat" | "recap" | "confirmation";

export function useApplyFlow(jobId: string) {
  const [screen, setScreen] = useState<ApplyScreen>("intro");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const resolveScreen = useCallback(async () => {
    setLoading(true);
    setError(null);

    // Already submitted in a previous visit - nothing left to resolve.
    if (isSubmitted(jobId)) {
      setSessionId(peekSessionId(jobId));
      setScreen("confirmation");
      setLoading(false);
      return;
    }

    const storedId = peekSessionId(jobId);

    // No stored session for this job yet - fast path, no network call needed.
    if (!storedId) {
      setSessionId(null);
      setScreen("intro");
      setLoading(false);
      return;
    }

    try {
      const state = await getSessionState(storedId);
      setSessionId(storedId);

      if (!state.started) {
        // A session id was stored but the backend never saw it (e.g. it
        // restarted and lost its in-memory sessions) - safe to restart clean.
        setScreen("intro");
      } else if (!state.finished) {
        setScreen("chat");
      } else {
        setScreen("recap");
      }
    } catch {
      setError("Impossible de reprendre votre candidature. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    void resolveScreen();
  }, [resolveScreen]);

  const handleStarted = useCallback((id: string) => {
    setSessionId(id);
    setScreen("chat");
  }, []);

  const handleFinished = useCallback(() => {
    setScreen("recap");
  }, []);

  const handleConfirmed = useCallback(() => {
    markSubmitted(jobId);
    setScreen("confirmation");
  }, [jobId]);

  return {
    screen,
    sessionId,
    loading,
    error,
    retry: resolveScreen,
    handleStarted,
    handleFinished,
    handleConfirmed,
  };
}
