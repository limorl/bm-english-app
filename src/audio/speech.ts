import { WORD_BY_ID } from "../data/curriculum";

const SPEAK_TO_ID: Record<string, string> = Object.fromEntries(
  Object.values(WORD_BY_ID).map((w) => [w.speak.toLowerCase(), w.id]),
);

let current: HTMLAudioElement | null = null;
let unlocked = false;

function audioUrl(id: string): string {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}audio/${id}.wav`;
}

export function unlockAudio(): void {
  if (unlocked || typeof window === "undefined") return;
  unlocked = true;
  const silent = new Audio(
    "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",
  );
  silent.volume = 0.01;
  void silent.play().catch(() => {
    unlocked = false;
  });
}

export function stopSpeaking(): void {
  if (current) {
    current.pause();
    current.src = "";
    current = null;
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function speakEnglish(text: string, wordId?: string): void {
  if (typeof window === "undefined") return;
  unlockAudio();
  stopSpeaking();
  const id = wordId ?? SPEAK_TO_ID[text.toLowerCase()];
  if (id) {
    const clip = new Audio(audioUrl(id));
    clip.volume = 1;
    current = clip;
    void clip.play().catch(() => {
      if (current === clip) speakSynth(text);
    });
    return;
  }
  speakSynth(text);
}

function speakSynth(text: string): void {
  const synth = window.speechSynthesis;
  if (!synth) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.9;
  utter.pitch = 1.05;
  utter.volume = 1;
  try {
    synth.resume();
  } catch {
    /* ignore */
  }
  synth.speak(utter);
}

export function canSpeak(): boolean {
  return typeof window !== "undefined";
}

export function warmSpeech(): void {
  if (typeof window === "undefined") return;
  window.addEventListener("pointerdown", unlockAudio, { once: true });
  window.addEventListener("keydown", unlockAudio, { once: true });
}
