import { useState } from "react";
import { uploadCv, validateCvFile } from "../api/cv";
import { submitConsent } from "../api/consent";
import { getOrCreateSessionId } from "../utils/session";

export function useJobIntro(jobId: string, onStarted: (sessionId: string) => void) {
  const [consented, setConsented] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);

  async function start() {
    if (!consented) return;

    setStarting(true);
    setStartError(null);
    setCvError(null);

    // Idempotent: a retry after a failed step below reuses this same id
    // rather than orphaning whatever was already uploaded under it.
    const sessionId = getOrCreateSessionId(jobId);

    try {
      if (cvFile) {
        const validationError = validateCvFile(cvFile);
        if (validationError) {
          setCvError(validationError);
          setStarting(false);
          return;
        }
        await uploadCv(sessionId, cvFile);
      }

      await submitConsent(sessionId, jobId);

      // The chat screen's own hook (useConversation) detects a brand-new
      // session and sends the welcome message itself - no separate "start"
      // call needed here.
      onStarted(sessionId);
    } catch (err) {
      setStartError(err instanceof Error ? err.message : "Le démarrage a échoué. Réessayez.");
    } finally {
      setStarting(false);
    }
  }

  return {
    consented,
    setConsented,
    cvFile,
    setCvFile,
    cvError,
    starting,
    startError,
    start,
  };
}
