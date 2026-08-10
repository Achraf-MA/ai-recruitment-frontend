import { useEffect } from "react";
import { ConversationHeader } from "./ConversationHeader";
import { ConversationTranscript } from "./ConversationTranscript";
import { MessageComposer } from "./MessageComposer";
import { useConversation } from "../hooks/useConversation";
import { EXPECTED_TURNS, JOB_COMPANY } from "../config";
import type { Job } from "../types/job";

interface ChatScreenProps {
  job: Job;
  sessionId: string;
  onFinished: () => void;
}

export function ChatScreen({ job, sessionId, onFinished }: ChatScreenProps) {
  const { turns, isStarting, isSending, finished, error, sendMessage, dismissError } = useConversation(sessionId);

  const userTurnCount = turns.filter((turn) => turn.role === "user").length;
  const progressPercent = finished ? 100 : Math.min(100, Math.round((userTurnCount / EXPECTED_TURNS) * 100));

  // Safe to act on this immediately: unlike a "go back to chat" flow, nothing
  // ever remounts this screen once the interview is finished (see RecapScreen),
  // so this can't fire repeatedly or bounce the user back and forth.
  useEffect(() => {
    if (finished) onFinished();
  }, [finished, onFinished]);

  return (
    <>
      <ConversationHeader
        jobTitle={job.titre}
        jobCompany={JOB_COMPANY}
        progressPercent={progressPercent}
        userTurnCount={userTurnCount}
      />
      <ConversationTranscript turns={turns} isStarting={isStarting} isSending={isSending} error={error} onRetry={dismissError} />
      <MessageComposer finished={finished} disabled={isStarting || isSending || finished} onSend={sendMessage} />
    </>
  );
}
