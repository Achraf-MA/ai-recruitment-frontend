// Keyed per job, since a candidate could apply to two different jobs in the
// same browser tab - a single global key (the original single-job version of
// this app used one) would collide between them.
const sessionKey = (jobId: string) => `conversational-apply:session-id:${jobId}`;
const submittedKey = (jobId: string) => `conversational-apply:submitted:${jobId}`;

/** Reads the stored session id without creating one. */
export function peekSessionId(jobId: string): string | null {
  return sessionStorage.getItem(sessionKey(jobId));
}

/**
 * Returns the existing session id for this job, or creates and persists a new
 * one. Idempotent by design: calling this again after a failed retry returns
 * the SAME id (since it's already in storage), so a failed consent/CV-upload
 * step never gets silently discarded and re-created under a new id.
 */
export function getOrCreateSessionId(jobId: string): string {
  const existing = peekSessionId(jobId);
  if (existing) return existing;

  const id = crypto.randomUUID();
  sessionStorage.setItem(sessionKey(jobId), id);
  return id;
}

// Whether this session has already been confirmed/pushed - the backend's
// GET /chat/session/:id has no notion of "submitted to Scorify", so we track
// that step ourselves.
export function isSubmitted(jobId: string): boolean {
  return sessionStorage.getItem(submittedKey(jobId)) === "true";
}

export function markSubmitted(jobId: string): void {
  sessionStorage.setItem(submittedKey(jobId), "true");
}
