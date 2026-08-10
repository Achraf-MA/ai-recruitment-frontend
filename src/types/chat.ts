export type ThemeMode = "light" | "dark";

export type ChatRole = "assistant" | "user" | "system";

export interface ChatTurn {
  role: ChatRole;
  content: string;
}
