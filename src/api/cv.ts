import { ApiError } from "./client";

const API_BASE = import.meta.env.VITE_API_BASE || "";
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export interface CvUploadResponse {
  success: boolean;
  message: string;
}

/** Mirrors the backend's own validation (see CvExtractionService) so a bad file
 * fails fast client-side instead of round-tripping to the server first. */
export function validateCvFile(file: File): string | null {
  if (file.type !== "application/pdf") return "Le fichier doit être un PDF.";
  if (file.size > MAX_SIZE_BYTES) return "Le fichier ne doit pas dépasser 5 Mo.";
  return null;
}

export async function uploadCv(sessionId: string, file: File): Promise<CvUploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  // No Content-Type header here on purpose - the browser sets the multipart
  // boundary itself; setting it manually breaks the upload.
  const response = await fetch(`${API_BASE}/chat/${sessionId}/cv`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(response.status, body?.message ?? "Le CV n'a pas pu être traité.");
  }

  return response.json();
}
