import { useEffect, useState } from "react";
import type { ChatTurn } from "../types/chat";
import { getSessionState, postChat } from "../api/chatApi";
import { normalizeTurn } from "../api/normalizeTurn";

const CONNECTION_ERROR = "Impossible de joindre l'agent. Vérifiez que le backend Spring Boot tourne.";
const SEND_ERROR = "La réponse n'a pas pu être récupérée. Vous pouvez réessayer.";

export function useConversation(sessionId: string) {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [isStarting, setIsStarting] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // On mount: resume an existing session, or kick off a brand new one.
  useEffect(() => {
    let cancelled = false;

    async function loadOrStartConversation() {
      try {
        const state = await getSessionState(sessionId);
        if (cancelled) return;

        const messages = Array.isArray(state.messages) ? state.messages.map(normalizeTurn) : [];
        const isBrandNewSession = !state.started && !state.finished && messages.length === 0;

        if (isBrandNewSession) {
          const { reply, interviewFinished } = await postChat(sessionId, "");
          if (cancelled) return;
          setTurns([{ role: "assistant", content: reply }]);
          setFinished(interviewFinished);
        } else {
          setTurns(messages);
          setFinished(state.finished);
        }
      } catch {
        if (!cancelled) setError(CONNECTION_ERROR);
      } finally {
        if (!cancelled) setIsStarting(false);
      }
    }

    void loadOrStartConversation();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  async function sendMessage(message: string) {
    setError(null);
    setTurns((previous) => [...previous, { role: "user", content: message }]);
    setIsSending(true);

    try {
      const { reply, interviewFinished } = await postChat(sessionId, message);
      setTurns((previous) => [...previous, { role: "assistant", content: reply }]);
      if (interviewFinished) setFinished(true);
    } catch {
      setError(SEND_ERROR);
    } finally {
      setIsSending(false);
    }
  }

  return {
    turns,
    isStarting,
    isSending,
    finished,
    error,
    sendMessage,
    dismissError: () => setError(null),
  };
}
