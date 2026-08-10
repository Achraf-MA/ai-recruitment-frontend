import type { ApplyScreen } from "../hooks/useApplyFlow";

const STEPS: Array<{ screen: ApplyScreen; label: string }> = [
  { screen: "intro", label: "Offre" },
  { screen: "chat", label: "Entretien" },
  { screen: "recap", label: "Récapitulatif" },
  { screen: "confirmation", label: "Confirmation" },
];

interface ApplyProgressStepsProps {
  currentScreen: ApplyScreen;
}

export function ApplyProgressSteps({ currentScreen }: ApplyProgressStepsProps) {
  const currentIndex = STEPS.findIndex((step) => step.screen === currentScreen);

  return (
    <nav className="apply-steps" aria-label="Progression de la candidature">
      <ol className="apply-steps-list">
        {STEPS.map((step, index) => {
          const state = index < currentIndex ? "done" : index === currentIndex ? "active" : "pending";
          return (
            <li
              key={step.screen}
              className={`apply-step apply-step--${state}`}
              aria-current={index === currentIndex ? "step" : undefined}
            >
              <span className="apply-step-dot" aria-hidden="true" />
              <span className="apply-step-label">{step.label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
