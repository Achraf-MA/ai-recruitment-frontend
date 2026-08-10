/**
 * Reads the job id from either a path (/apply/:jobId) or a query parameter
 * (?job=jobId). Supporting both means this can be deployed as a plain static
 * SPA without needing server-side rewrite rules for the path form, while
 * still supporting clean per-job URLs when the host does support rewrites.
 */
export function readJobIdFromLocation(): string | null {
  const pathMatch = window.location.pathname.match(/\/apply\/([^/?#]+)/);
  if (pathMatch) return decodeURIComponent(pathMatch[1]);

  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get("job");
  return fromQuery ? decodeURIComponent(fromQuery) : null;
}

export function buildApplyUrl(jobId: string): string {
  return `/apply/${encodeURIComponent(jobId)}`;
}
