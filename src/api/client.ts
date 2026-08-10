const API_BASE = import.meta.env.VITE_API_BASE || "";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, options);

  if (!response.ok) {
    throw new ApiError(response.status, await readErrorMessage(response));
  }

  return response.json() as Promise<T>;
}

// Prefer a structured { message } body (as our backend's exception handlers return)
// over a generic status-code message, when one is available.
async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = await response.clone().json();
    if (body && typeof body.message === "string") return body.message;
  } catch {
    // body wasn't JSON - fall through to the generic message below
  }
  return `Le serveur a répondu ${response.status}`;
}
