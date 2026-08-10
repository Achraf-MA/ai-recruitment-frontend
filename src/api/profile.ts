import { apiRequest } from "./client";
import type { Profile } from "../types/profile";

export function fetchProfile(sessionId: string): Promise<Profile> {
  return apiRequest<Profile>(`/chat/${sessionId}/profile`);
}
