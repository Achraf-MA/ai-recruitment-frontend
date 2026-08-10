import { useRef, type ChangeEvent } from "react";
import { useJobIntro } from "../hooks/useJobIntro";
import { ErrorState } from "./ErrorState";
import type { Job } from "../types/job";

interface JobIntroScreenProps {
  job: Job;
  jobId: string;
  onStarted: (sessionId: string) => void;
}

export function JobIntroScreen({ job, jobId, onStarted }: JobIntroScreenProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    consented,
    setConsented,
    cvFile,
    setCvFile,
    cvError,
    starting,
    startError,
    start,
  } = useJobIntro(jobId, onStarted);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setCvFile(event.target.files?.[0] ?? null);
  }

  function handleRemoveCv() {
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="job-intro">
      <p className="eyebrow">Candidature conversationnelle</p>
      <h1 className="job-title">{job.titre}</h1>
      <p className="job-intro-description">{job.description}</p>

      {job.exigencesPubliques.length > 0 && (
        <div className="job-intro-requirements">
          <h2>Ce que recherche le recruteur</h2>
          <ul>
            {job.exigencesPubliques.map((requirement) => (
              <li key={requirement}>{requirement}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="job-intro-cv">
        <label className="job-intro-cv-label" htmlFor="cv-upload">
          Joindre votre CV (PDF, optionnel) - l'agent adaptera ses questions en conséquence
        </label>
        <input id="cv-upload" ref={fileInputRef} type="file" accept="application/pdf" onChange={handleFileChange} />
        {cvFile && (
          <div className="job-intro-cv-file">
            <span>{cvFile.name}</span>
            <button type="button" onClick={handleRemoveCv}>
              Retirer
            </button>
          </div>
        )}
        {cvError && <p className="job-intro-cv-error">{cvError}</p>}
      </div>

      <label className="job-intro-consent">
        <input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} />
        <span>
          J'accepte que mes réponses soient collectées et transmises au recruteur dans le cadre de cette
          candidature, conformément au RGPD.
        </span>
      </label>

      {startError && <ErrorState message={startError} onRetry={start} />}

      <button type="button" className="job-intro-start" disabled={!consented || starting} onClick={start}>
        {starting ? "Démarrage…" : "Commencer l'entretien"}
      </button>
    </div>
  );
}
