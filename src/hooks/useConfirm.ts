import { useState } from "react";
import { confirmSubmission } from "../api/confirm";

export function useConfirm(sessionId: string, onConfirmed: () => void) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      await confirmSubmission(sessionId);
      onConfirmed();
    } catch {
      setError("L'envoi a échoué. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  }

  return { submitting, error, submit };
}
