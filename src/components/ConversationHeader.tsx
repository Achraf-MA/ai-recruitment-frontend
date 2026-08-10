import type { ThemeMode } from "../types/chat";
import { ThemeToggle } from "./ThemeToggle";

interface ConversationHeaderProps {
  jobTitle: string;
  jobCompany: string;
  progressPercent: number;
  userTurnCount: number;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

export function ConversationHeader({
  jobTitle,
  jobCompany,
  progressPercent,
  userTurnCount,
  theme,
  onToggleTheme,
}: ConversationHeaderProps) {
  return (
    <header className="widget-header">
      <div className="header-content">
        <p className="eyebrow">Candidature conversationnelle</p>
        <h1 className="job-title">{jobTitle}</h1>
        <p className="job-sub">{jobCompany} · l'agent adapte ses questions à vos réponses</p>

        <div className="progress-rail">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="progress-label">échange {userTurnCount}</span>
        </div>
      </div>

      {theme && onToggleTheme && <ThemeToggle theme={theme} onToggle={onToggleTheme} />}
    </header>
  );
}
