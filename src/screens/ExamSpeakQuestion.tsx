import { useCallback, useEffect, useRef, useState } from "react";
import { speakEnglish, stopSpeaking } from "../audio/speech";
import { playSuccessSound } from "../audio/sfx";
import {
  alternativesOf,
  createRecognition,
  isRecognitionSupported,
  matchesSpoken,
  type Recognition,
} from "../audio/recognize";
import { WordArt } from "../illustrations/WordArt";
import type { Word } from "../types";

type SpeakStatus =
  | "idle"
  | "listening"
  | "wrong"
  | "success"
  | "blocked"
  | "unsupported"
  | "network";

const SPARKLES = ["⭐", "✨", "🌟", "💫", "🎉", "⭐", "✨", "🌟"];

export function ExamSpeakQuestion({
  word,
  index,
  total,
  retry,
  onResult,
}: {
  word: Word;
  index: number;
  total: number;
  retry: boolean;
  /** correct = said it right; false = skipped */
  onResult: (correct: boolean) => void;
}) {
  const supported = isRecognitionSupported();
  const [status, setStatus] = useState<SpeakStatus>(supported ? "idle" : "unsupported");
  const [heard, setHeard] = useState("");
  const recRef = useRef<Recognition | null>(null);
  const doneRef = useRef(false);
  const matchedRef = useRef(false);
  const playingRef = useRef(false);
  const timers = useRef<number[]>([]);
  const playTimer = useRef<number | null>(null);
  const heardRef = useRef(false);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const markAudioPlaying = useCallback((ms = 2200) => {
    playingRef.current = true;
    if (playTimer.current !== null) window.clearTimeout(playTimer.current);
    // Clips are short; give the audio time to finish before the mic can start again.
    playTimer.current = window.setTimeout(() => {
      playingRef.current = false;
      playTimer.current = null;
    }, ms);
  }, []);

  const stopRecognition = useCallback((abort = true) => {
    const rec = recRef.current;
    if (!rec) return;
    recRef.current = null;
    rec.onresult = null;
    rec.onerror = null;
    rec.onend = null;
    try {
      if (abort) rec.abort();
      else rec.stop();
    } catch {
      /* already stopped */
    }
  }, []);

  const succeed = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    stopRecognition();
    stopSpeaking();
    setStatus("success");
    playSuccessSound();
    later(() => onResultRef.current(true), 1400);
  }, [later, stopRecognition]);

  const startListening = useCallback(() => {
    if (doneRef.current) return;
    if (playingRef.current) {
      stopSpeaking();
      playingRef.current = false;
      if (playTimer.current !== null) {
        window.clearTimeout(playTimer.current);
        playTimer.current = null;
      }
    }
    stopRecognition();
    const rec = createRecognition();
    if (!rec) {
      setStatus("unsupported");
      return;
    }
    recRef.current = rec;
    matchedRef.current = false;
    heardRef.current = false;
    rec.onstart = () => {
      if (recRef.current === rec) setStatus("listening");
    };
    rec.onresult = (event) => {
      if (recRef.current !== rec || doneRef.current) return;
      const transcripts: string[] = [];
      let finalText = "";
      for (let i = 0; i < event.results.length; i += 1) {
        const result = event.results[i];
        const alts = alternativesOf(result);
        transcripts.push(...alts);
        if (result.isFinal && alts[0]) finalText = alts[0];
      }
      if (matchesSpoken(transcripts, word.speak) || matchesSpoken(transcripts, word.en)) {
        matchedRef.current = true;
        succeed();
        return;
      }
      if (transcripts.length) heardRef.current = true;
      if (finalText) setHeard(finalText);
    };
    rec.onerror = (event) => {
      if (recRef.current !== rec) return;
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        recRef.current = null;
        setStatus("blocked");
      } else if (event.error === "network") {
        recRef.current = null;
        setStatus("network");
      } else if (event.error === "audio-capture") {
        recRef.current = null;
        setStatus("blocked");
      }
    };
    rec.onend = () => {
      if (recRef.current !== rec) return;
      recRef.current = null;
      if (doneRef.current || matchedRef.current) return;
      setStatus((prev) => {
        if (prev === "blocked" || prev === "unsupported" || prev === "network") return prev;
        return heardRef.current ? "wrong" : "idle";
      });
    };
    try {
      setHeard("");
      setStatus("listening");
      rec.start();
    } catch {
      recRef.current = null;
      setStatus("idle");
    }
  }, [stopRecognition, succeed, word.en, word.speak]);

  // Each new word: reset state (no auto-play so the kid recalls from the image; play button is always available).
  useEffect(() => {
    doneRef.current = false;
    setHeard("");
    if (supported) setStatus("idle");
    return () => {
      if (playTimer.current !== null) window.clearTimeout(playTimer.current);
      playingRef.current = false;
      stopRecognition();
      stopSpeaking();
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, [word.id, supported, stopRecognition]);

  function playWord() {
    if (doneRef.current) return;
    // Stop the mic first so it does not hear the app's own voice.
    const wasListening = recRef.current !== null;
    stopRecognition();
    if (wasListening) setStatus(heardRef.current ? "wrong" : "idle");
    speakEnglish(word.speak, word.id);
    markAudioPlaying();
  }

  function skip() {
    if (doneRef.current) return;
    doneRef.current = true;
    stopRecognition();
    stopSpeaking();
    onResultRef.current(false);
  }

  const micDisabled = status === "success" || status === "unsupported";

  return (
    <div className={"round exam-round exam-speak" + (status === "success" ? " is-success" : "")}>
      <p className="progress-mini">
        {retry ? "🔁 " : ""}
        {index + 1}/{total}
      </p>

      <div className={"exam-speak-card" + (status === "success" ? " success" : "")}>
        <WordArt wordId={word.id} />
        <span className="exam-speak-he" lang="he" dir="rtl">
          {word.he}
        </span>
        {status === "success" ? (
          <div className="exam-sparkles" aria-hidden>
            {SPARKLES.map((s, i) => (
              <span key={i} className={"exam-sparkle s" + i}>
                {s}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="exam-speak-actions">
        <button
          type="button"
          className="exam-play-btn"
          onClick={playWord}
          disabled={status === "success"}
          aria-label="Hear the word"
        >
          <span aria-hidden>🔊</span>
          <small className="he" lang="he" dir="rtl">
            לשמוע
          </small>
        </button>

        <button
          type="button"
          className={"exam-mic-btn" + (status === "listening" ? " listening" : "")}
          onClick={
            status === "listening"
              ? () => {
                  stopRecognition(true);
                  setStatus(heardRef.current ? "wrong" : "idle");
                }
              : startListening
          }
          disabled={micDisabled}
          aria-label={status === "listening" ? "Listening" : "Say the word"}
        >
          <span className="exam-mic-ring" aria-hidden />
          <span className="exam-mic-emoji" aria-hidden>
            🎤
          </span>
        </button>
      </div>

      <div className="exam-speak-feedback" aria-live="polite">
        {status === "success" ? (
          <p className="coach yes exam-speak-success">⭐ כל הכבוד!</p>
        ) : status === "listening" ? (
          <p className="he exam-speak-hint listening" lang="he" dir="rtl">
            מקשיב… תגיד את המילה באנגלית 🎤
          </p>
        ) : status === "wrong" ? (
          <p className="he exam-speak-hint retry" lang="he" dir="rtl">
            כמעט! ננסה שוב? לחץ על המיקרופון 💪
            {heard ? (
              <small className="exam-heard" dir="ltr">
                {" "}
                ({heard})
              </small>
            ) : null}
          </p>
        ) : status === "unsupported" ? (
          <p className="he exam-speak-hint retry" lang="he" dir="rtl">
            הדפדפן הזה לא תומך בזיהוי דיבור. אפשר לתרגל ב־Safari באייפד, או לדלג.
          </p>
        ) : status === "network" ? (
          <p className="he exam-speak-hint retry" lang="he" dir="rtl">
            זיהוי הדיבור צריך חיבור לאינטרנט. בדקו את החיבור ונסו שוב, או דלגו.
          </p>
        ) : status === "blocked" ? (
          <p className="he exam-speak-hint retry" lang="he" dir="rtl">
            אין גישה למיקרופון. צריך לאשר מיקרופון בהגדרות, או לדלג.
          </p>
        ) : (
          <p className="he exam-speak-hint" lang="he" dir="rtl">
            לחץ על המיקרופון ותגיד את המילה באנגלית
          </p>
        )}
      </div>

      {status !== "success" ? (
        <button type="button" className="exam-skip-btn" onClick={skip}>
          <span lang="he" dir="rtl">
            דלג · למילה הבאה ⏭️
          </span>
        </button>
      ) : null}
    </div>
  );
}
