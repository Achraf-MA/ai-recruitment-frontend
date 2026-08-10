import { apiRequest } from "./client";

export interface ConfirmResponse {
  submitted: boolean;
}

export function confirmSubmission(sessionId: string): Promise<ConfirmResponse> {
  return apiRequest<ConfirmResponse>(`/chat/${sessionId}/confirm`, { method: "POST" });
}
