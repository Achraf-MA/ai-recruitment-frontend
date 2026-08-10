import { useEffect, useRef } from "react";
import type { ChatTurn } from "../types/chat";

interface ConversationTranscriptProps {
  turns: ChatTurn[];
  isStarting: boolean;
  isSending: boolean;
  error: string | null;
  onRetry: () => void;
}

function TypingIndicator() {
  return (
    <div className="turn assistant">
      <span className="turn-tag">agent</span>
      <div className="bubble">
        <span className="typing">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  );
}

// Renders the conversation history, loading state, and inline error message.
// Auto-scrolls itself to the bottom whenever the transcript changes.
export function ConversationTranscript({
  turns,
  isStarting,
  isSending,
  error,
  onRetry,
}: ConversationTranscriptProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [turns, isSending]);

  return (
    <div className="transcript" ref={scrollRef}>
      {isStarting && <TypingIndicator />}

      {turns.map((turn, index) => (
        <div className={`turn ${turn.role}`} key={`${turn.role}-${index}`}>
          {turn.role !== "system" && (
            <span className="turn-tag">{turn.role === "assistant" ? "agent" : "vous"}</span>
          )}
          <div className="bubble">{turn.content}</div>
        </div>
      ))}

      {isSending && <TypingIndicator />}

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={onRetry}>Fermer</button>
        </div>
      )}
    </div>
  );
}
