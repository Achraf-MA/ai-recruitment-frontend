// Configuration values injected by Vite at build time.
// Job title now comes from the fetched Job (per-job, not a static constant).
export const JOB_COMPANY = import.meta.env.VITE_JOB_COMPANY || "Scorify";

// Used only to estimate progress in the UI - the backend decides when the
// interview actually ends.
export const EXPECTED_TURNS = 10;
