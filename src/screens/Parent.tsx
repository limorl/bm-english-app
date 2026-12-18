import { useState } from "react";
import { UNITS, WORD_BY_ID } from "../data/curriculum";
import { percent } from "../data/utils";
import {
  isWordMastered,
  isWordWeak,
  masteredCount,
  overallAccuracy,
  totalStars,
  totalWords,
  unitAccuracy,
} from "../storage/progress";
import type { Progress } from "../types";

export function Parent({
  progress,
  onBack,
  onReset,
  onDelete,
}: {
  progress: Progress;
  onBack: () => void;
  onReset: () => void;
  onDelete: () => void;
}) {
  const [confirm, setConfirm] = useState<"reset" | "delete" | null>(null);
  const words = Object.entries(progress.words);
  const mastered = words.filter(([, s]) => isWordMastered(s));
  const weak = words.filter(([, s]) => isWordWeak(s));
  const nextUnit =
    UNITS.find((u) => u.id !== "exam-prep" && (progress.stars[u.id] ?? 0) < 3) ??
    UNITS.filter((u) => u.id !== "exam-prep").slice(-1)[0];

  return (
    <div className="screen parent-screen">
      <header className="parent-head">
        <button type="button" className="btn ghost" onClick={onBack}>
          Back
        </button>
        <h1>Grown-ups</h1>
      </header>
      <p className="parent-sub">
        Showing <strong>{progress.name}</strong> only. Other players on this iPad
        keep their own stars and words.
      </p>

      <div className="parent-stats">
        <div>
          <b>{progress.level}</b>
          <span>Level</span>
        </div>
        <div>
          <b>{progress.score}</b>
          <span>Score</span>
        </div>
        <div>
          <b>{progress.streak}</b>
          <span>Day streak</span>
        </div>
        <div>
          <b>{percent(overallAccuracy(progress))}</b>
          <span>Accuracy</span>
        </div>
        <div>
          <b>
            {masteredCount(progress)}/{totalWords()}
          </b>
          <span>Words</span>
        </div>
        <div>
          <b>{totalStars(progress)}</b>
          <span>Stars</span>
        </div>
      </div>

      <h2>Units</h2>
      <ul className="parent-units">
        {UNITS.map((u) => (
          <li key={u.id}>
            <span>
              {u.titleEn} · {u.titleHe}
            </span>
            <span>
              {progress.stars[u.id] ?? 0}★ · {percent(unitAccuracy(progress, u.id))}
            </span>
          </li>
        ))}
      </ul>

      <h2>Words learned</h2>
      <p className="parent-list">
        {mastered.length
          ? mastered
              .map(([id]) => WORD_BY_ID[id]?.en)
              .filter(Boolean)
              .join(", ")
          : "None yet — play a unit together."}
      </p>

      <h2>Needs a little extra</h2>
      <p className="parent-list">
        {weak.length
          ? weak
              .map(([id]) => WORD_BY_ID[id]?.en)
              .filter(Boolean)
              .join(", ")
          : "No weak words right now."}
      </p>

      <h2>Next practice</h2>
      <p className="parent-list">
        {nextUnit.titleEn} ({nextUnit.titleHe}). Last session{" "}
        {progress.lastSessionDate}.
      </p>

      <div className="parent-danger">
        {confirm === null ? (
          <>
            <button type="button" className="btn quiet" onClick={() => setConfirm("reset")}>
              Reset {progress.name}’s progress
            </button>
            <button type="button" className="btn quiet" onClick={() => setConfirm("delete")}>
              Remove this player
            </button>
          </>
        ) : (
          <div className="confirm-box">
            <p>
              {confirm === "reset"
                ? `Erase stars, score, and words for ${progress.name}? This cannot be undone. Other players are not touched.`
                : `Remove ${progress.name} from this iPad? Their save will be deleted. Other players stay.`}
            </p>
            <div className="row-actions">
              <button type="button" className="btn ghost" onClick={() => setConfirm(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  if (confirm === "reset") onReset();
                  else onDelete();
                }}
              >
                Yes, I’m sure
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
