import { speakEnglish } from "../audio/speech";

export function SpeakButton({
  text,
  wordId,
  large = false,
  label = "Hear it",
}: {
  text: string;
  wordId?: string;
  large?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      className={`speak-btn ${large ? "speak-btn-lg" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        speakEnglish(text, wordId);
      }}
      aria-label={`Hear ${text}`}
    >
      <span className="speak-icon" aria-hidden>
        🔊
      </span>
      <span>{label}</span>
    </button>
  );
}
