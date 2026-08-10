import { apiRequest } from "./client";

export interface ConsentResponse {
  accepted: boolean;
}

export function submitConsent(sessionId: string, jobId: string): Promise<ConsentResponse> {
  return apiRequest<ConsentResponse>(`/chat/${sessionId}/consent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobId, consent: true }),
  });
}
