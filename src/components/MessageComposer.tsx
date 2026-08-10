import { useRef, useState, type KeyboardEvent } from "react";

interface MessageComposerProps {
  finished: boolean;
  disabled: boolean;
  onSend: (message: string) => void;
}

const MAX_TEXTAREA_HEIGHT = 140;

// Presents the message entry form and handles submission behavior.
export function MessageComposer({ finished, disabled, onSend }: MessageComposerProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  function resetTextareaHeight() {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  }

  function submit() {
    const message = input.trim();
    if (!message || disabled) return;

    onSend(message);
    setInput("");
    requestAnimationFrame(resetTextareaHeight);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="composer-wrapper">
      <form
        className="composer"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          placeholder={finished ? "L'entretien est terminé." : "Écrivez votre réponse..."}
          value={input}
          disabled={disabled}
          onChange={(event) => {
            setInput(event.target.value);
            resetTextareaHeight();
          }}
          onKeyDown={handleKeyDown}
        />
        <button type="submit" disabled={disabled || !input.trim()} aria-label="Envoyer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>
      <p className="composer-hint">entrée pour envoyer · maj+entrée pour un saut de ligne</p>
    </div>
  );
}
