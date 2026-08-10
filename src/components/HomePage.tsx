import { useMemo, useState } from "react";
import { useJobs } from "../hooks/useJobs";
import { useTheme } from "../hooks/useTheme";
import { ThemeToggle } from "./ThemeToggle";
import { ErrorState } from "./ErrorState";
import { buildApplyUrl } from "../utils/jobId";
import type { Job } from "../types/job";

function matchesSearch(job: Job, query: string): boolean {
  const haystack = `${job.titre} ${job.description} ${job.exigencesPubliques.join(" ")}`.toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function JobCard({ job }: { job: Job }) {
  const visibleRequirements = job.exigencesPubliques.slice(0, 3);
  const hiddenRequirementCount = job.exigencesPubliques.length - visibleRequirements.length;

  return (
    <a className="job-card" href={buildApplyUrl(job.id)}>
      <h2 className="job-card-title">{job.titre}</h2>
      <p className="job-card-description">{job.description}</p>

      {visibleRequirements.length > 0 && (
        <ul className="job-card-tags">
          {visibleRequirements.map((requirement) => (
            <li key={requirement}>{requirement}</li>
          ))}
          {hiddenRequirementCount > 0 && <li className="job-card-tag-more">+{hiddenRequirementCount}</li>}
        </ul>
      )}

      <span className="job-card-cta">
        Postuler
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </span>
    </a>
  );
}

export function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const { jobs, loading, error, retry } = useJobs();
  const [search, setSearch] = useState("");

  const filteredJobs = useMemo(
    () => (search.trim() ? jobs.filter((job) => matchesSearch(job, search)) : jobs),
    [jobs, search]
  );

  return (
    <div className="home-page">
      <header className="home-header">
        <div>
          <p className="eyebrow">Candidature conversationnelle</p>
          <h1 className="home-title">Nos offres actuelles</h1>
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      {jobs.length > 0 && (
        <div className="home-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher un poste, une compétence..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      )}

      {loading && <div className="home-loading">Chargement des offres…</div>}

      {!loading && error && <ErrorState message={error} onRetry={retry} />}

      {!loading && !error && jobs.length === 0 && (
        <div className="home-empty">
          <p>Aucune offre n'est disponible pour le moment.</p>
        </div>
      )}

      {!loading && !error && jobs.length > 0 && filteredJobs.length === 0 && (
        <div className="home-empty">
          <p>Aucune offre ne correspond à « {search} ».</p>
        </div>
      )}

      {!loading && !error && filteredJobs.length > 0 && (
        <div className="home-grid">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
