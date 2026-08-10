import { useProfile } from "../hooks/useProfile";
import { useConfirm } from "../hooks/useConfirm";
import { ErrorState } from "./ErrorState";

interface RecapScreenProps {
  sessionId: string;
  onConfirmed: () => void;
}

export function RecapScreen({ sessionId, onConfirmed }: RecapScreenProps) {
  const { profile, loading, error, retry } = useProfile(sessionId);
  const { submitting, error: confirmError, submit } = useConfirm(sessionId, onConfirmed);

  if (loading) {
    return <div className="recap-loading">Préparation de votre récapitulatif…</div>;
  }

  if (error || !profile) {
    return <ErrorState message={error ?? "Récapitulatif indisponible."} onRetry={retry} />;
  }

  return (
    <div className="recap-screen">
      <h1 className="recap-title">Vérifiez votre profil</h1>
      <p className="recap-subtitle">
        Voici ce que nous avons retenu de votre entretien. Confirmez pour l'envoyer au recruteur.
      </p>

      <section className="recap-section">
        <h2>Profil</h2>
        <dl className="recap-list">
          {Object.entries(profile.profil).map(([field, value]) => (
            <div className="recap-row" key={field}>
              <dt>{field}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {Object.keys(profile.verbatims).length > 0 && (
        <section className="recap-section">
          <h2>Vos propres mots</h2>
          <dl className="recap-list">
            {Object.entries(profile.verbatims).map(([field, quote]) => (
              <div className="recap-row recap-row--verbatim" key={field}>
                <dt>{field}</dt>
                <dd>« {quote} »</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {confirmError && <ErrorState message={confirmError} onRetry={submit} />}

      <button type="button" className="recap-confirm" disabled={submitting} onClick={submit}>
        {submitting ? "Envoi en cours…" : "Confirmer et envoyer"}
      </button>
    </div>
  );
}
