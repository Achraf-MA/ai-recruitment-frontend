import type { ChatTurn } from "../types/chat";

const ROLE_ALIASES: Record<string, ChatTurn["role"]> = {
  user: "user",
  human: "user",
  me: "user",
  system: "system",
  info: "system",
};

function normalizeRole(rawRole: unknown): ChatTurn["role"] {
  if (typeof rawRole === "string") {
    const alias = ROLE_ALIASES[rawRole.toLowerCase()];
    if (alias) return alias;
  }
  return "assistant";
}

function firstNonEmptyString(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" && value) return value;
  }
  return "";
}

// The backend has used a few different field names for a turn over time
// (content/message/text/body, role/sender/type). This maps any of them
// onto the single shape the UI works with.
export function normalizeTurn(turn: Partial<ChatTurn> & Record<string, unknown>): ChatTurn {
  return {
    role: normalizeRole(turn.role ?? turn.sender ?? turn.type),
    content: firstNonEmptyString(turn.content, turn.message, turn.text, turn.body),
  };
}
