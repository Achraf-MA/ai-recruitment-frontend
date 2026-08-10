import { useTheme } from "../hooks/useTheme";
import { useJob } from "../hooks/useJob";
import { useApplyFlow } from "../hooks/useApplyFlow";
import { ApplyProgressSteps } from "./ApplyProgressSteps";
import { ThemeToggle } from "./ThemeToggle";
import { ErrorState } from "./ErrorState";
import { JobIntroScreen } from "./JobIntroScreen";
import { ChatScreen } from "./ChatScreen";
import { RecapScreen } from "./RecapScreen";
import { ConfirmationScreen } from "./ConfirmationScreen";

interface ApplyFlowProps {
  jobId: string;
}

export function ApplyFlow({ jobId }: ApplyFlowProps) {
  const { theme, toggleTheme } = useTheme();
  const { job, loading: jobLoading, error: jobError, retry: retryJob } = useJob(jobId);
  const {
    screen,
    sessionId,
    loading: flowLoading,
    error: flowError,
    retry: retryFlow,
    handleStarted,
    handleFinished,
    handleConfirmed,
  } = useApplyFlow(jobId);

  const loading = jobLoading || flowLoading;

  return (
    <div className="app">
      <div className="widget">
        <div className="apply-shell-bar">
          <ApplyProgressSteps currentScreen={screen} />
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        {loading && <div className="apply-loading">Chargement…</div>}

        {!loading && jobError && <ErrorState message={jobError} onRetry={retryJob} />}
        {!loading && !jobError && flowError && <ErrorState message={flowError} onRetry={retryFlow} />}

        {!loading && !jobError && !flowError && job && screen === "intro" && (
          <JobIntroScreen job={job} jobId={jobId} onStarted={handleStarted} />
        )}

        {!loading && !jobError && !flowError && job && screen === "chat" && sessionId && (
          <ChatScreen job={job} sessionId={sessionId} onFinished={handleFinished} />
        )}

        {!loading && !jobError && !flowError && screen === "recap" && sessionId && (
          <RecapScreen sessionId={sessionId} onConfirmed={handleConfirmed} />
        )}

        {!loading && !jobError && !flowError && screen === "confirmation" && <ConfirmationScreen />}
      </div>
    </div>
  );
}
