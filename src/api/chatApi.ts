import type { ChatTurn } from "../types/chat";
import { apiRequest } from "./client";

export interface ChatResponsePayload {
  reply: string;
  interviewFinished: boolean;
}

export interface SessionStateResponse {
  started: boolean;
  finished: boolean;
  messages: Array<Partial<ChatTurn> & Record<string, unknown>>;
}

export function postChat(sessionId: string, message: string): Promise<ChatResponsePayload> {
  return apiRequest("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, message }),
  });
}

export function getSessionState(sessionId: string): Promise<SessionStateResponse> {
  return apiRequest(`/chat/session/${sessionId}`);
}
