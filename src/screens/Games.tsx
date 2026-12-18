import { useEffect, useMemo, useState } from "react";
import { WORD_BY_ID, playableUnits } from "../data/curriculum";
import { choicesFor, shuffle } from "../data/utils";
import { speakEnglish } from "../audio/speech";
import { WordArt } from "../illustrations/WordArt";
import { SpeakButton } from "../components/SpeakButton";
import { Confetti } from "../components/Confetti";
import { isUnitUnlocked, recordAnswer } from "../storage/progress";
import type { GameKind, Progress, Word } from "../types";

function unlockedWords(progress: Progress): Word[] {
  const units = playableUnits();
  const words = units.filter((u) => isUnitUnlocked(progress, u.id)).flatMap((u) => u.words);
  return words.length ? words : units[0].words;
}

export function Games({
  kind,
  progress,
  onUpdate,
  onHome,
}: {
  kind: GameKind;
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const pool = unlockedWords(progress);
  if (kind === "memory") {
    return <Memory pool={pool} progress={progress} onUpdate={onUpdate} onHome={onHome} />;
  }
  if (kind === "match") {
    return <Match pool={pool} progress={progress} onUpdate={onUpdate} onHome={onHome} />;
  }
  return <ListenTap pool={pool} progress={progress} onUpdate={onUpdate} onHome={onHome} />;
}

function ListenTap({
  pool,
  progress,
  onUpdate,
  onHome,
}: {
  pool: Word[];
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const [queue] = useState(() => shuffle(pool).slice(0, 8));
  const [i, setI] = useState(0);
  const [miss, setMiss] = useState(0);
  const [status, setStatus] = useState<"idle" | "good" | "again">("idle");
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const word = queue[i];
  const options = useMemo(() => (word ? choicesFor(word, pool, 4) : []), [word, pool]);

  useEffect(() => {
    if (word) speakEnglish(word.speak);
  }, [word]);

  if (done || !word) {
    return (
      <EndCard title="Nice listening!" onHome={onHome} />
    );
  }

  return (
    <div className="screen play-screen">
      <GameHead title="Listen & tap" onHome={onHome} step={i + 1} total={queue.length} />
      <button type="button" className="listen-prompt" onClick={() => speakEnglish(word.speak)}>
        <span className="big-speaker">🔊</span>
        Tap to hear
      </button>
      <div className={`choice-grid ${status}`}>
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`choice ${picked === opt.id && status === "good" ? "good" : ""} ${picked === opt.id && status === "again" ? "bad" : ""} ${miss >= 2 && opt.id === word.id ? "hint" : ""}`}
            onClick={() => {
              if (status === "good") return;
              setPicked(opt.id);
              const ok = opt.id === word.id;
              onUpdate(recordAnswer(progress, word.id, ok, miss === 0));
              if (ok) {
                setStatus("good");
                window.setTimeout(() => {
                  if (i + 1 >= queue.length) setDone(true);
                  else {
                    setI(i + 1);
                    setMiss(0);
                    setPicked(null);
                    setStatus("idle");
                  }
                }, 650);
              } else {
                setStatus("again");
                setMiss(miss + 1);
                window.setTimeout(() => {
                  setPicked(null);
                  setStatus("idle");
                }, 600);
              }
            }}
          >
            <WordArt wordId={opt.id} />
          </button>
        ))}
      </div>
      <p className="coach">{status === "again" ? "Try again · נסה שוב" : status === "good" ? "Yes!" : "\u00a0"}</p>
    </div>
  );
}

function Match({
  pool,
  progress,
  onUpdate,
  onHome,
}: {
  pool: Word[];
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const [queue] = useState(() => shuffle(pool).slice(0, 6));
  const [i, setI] = useState(0);
  const [pickedArt, setPickedArt] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const word = queue[i];
  const options = useMemo(() => (word ? choicesFor(word, pool, 4) : []), [word, pool]);

  if (done || !word) return <EndCard title="Super matcher!" onHome={onHome} />;

  return (
    <div className="screen play-screen">
      <GameHead title="Match the picture" onHome={onHome} step={i + 1} total={queue.length} />
      <div className="look-prompt">
        <h2 className="en-word">{word.en}</h2>
        <SpeakButton text={word.speak} large />
      </div>
      <div className="choice-grid">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`choice ${pickedArt === opt.id ? (opt.id === word.id ? "good" : "bad") : ""}`}
            onClick={() => {
              if (pickedArt) return;
              setPickedArt(opt.id);
              const ok = opt.id === word.id;
              onUpdate(recordAnswer(progress, word.id, ok, true));
              window.setTimeout(() => {
                if (ok) {
                  if (i + 1 >= queue.length) setDone(true);
                  else {
                    setI(i + 1);
                    setPickedArt(null);
                  }
                } else {
                  setPickedArt(null);
                }
              }, 650);
            }}
          >
            <WordArt wordId={opt.id} />
          </button>
        ))}
      </div>
    </div>
  );
}

type MemCard = { key: string; wordId: string; face: "art" | "en" };

function Memory({
  pool,
  progress,
  onUpdate,
  onHome,
}: {
  pool: Word[];
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const [cards] = useState<MemCard[]>(() => {
    const words = shuffle(pool).slice(0, 4);
    const pairs: MemCard[] = words.flatMap((w) => [
      { key: `${w.id}-art`, wordId: w.id, face: "art" as const },
      { key: `${w.id}-en`, wordId: w.id, face: "en" as const },
    ]);
    return shuffle(pairs);
  });
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const won = matched.length === cards.length;

  function flip(card: MemCard) {
    if (busy || open.includes(card.key) || matched.includes(card.key)) return;
    const next = [...open, card.key];
    setOpen(next);
    if (next.length === 2) {
      const [a, b] = next.map((k) => cards.find((c) => c.key === k)!);
      setBusy(true);
      const ok = a.wordId === b.wordId && a.face !== b.face;
      onUpdate(recordAnswer(progress, a.wordId, ok, true));
      window.setTimeout(() => {
        if (ok) setMatched((m) => [...m, a.key, b.key]);
        setOpen([]);
        setBusy(false);
      }, 700);
    }
  }

  return (
    <div className="screen play-screen">
      <GameHead title="Memory pairs" onHome={onHome} step={matched.length / 2} total={cards.length / 2} />
      {won ? (
        <EndCard title="You found them all!" onHome={onHome} />
      ) : (
        <div className="memory-grid">
          {cards.map((card) => {
            const isOpen = open.includes(card.key) || matched.includes(card.key);
            return (
              <button
                key={card.key}
                type="button"
                className={`mem-card ${isOpen ? "open" : ""} ${matched.includes(card.key) ? "good" : ""}`}
                onClick={() => flip(card)}
              >
                {isOpen ? (
                  card.face === "art" ? (
                    <WordArt wordId={card.wordId} />
                  ) : (
                    <span className="mem-word">{WORD_BY_ID[card.wordId]?.en}</span>
                  )
                ) : (
                  <span className="mem-back">★</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function GameHead({
  title,
  onHome,
  step,
  total,
}: {
  title: string;
  onHome: () => void;
  step: number;
  total: number;
}) {
  return (
    <header className="play-head">
      <button type="button" className="icon-btn" onClick={onHome} aria-label="Home">
        ←
      </button>
      <div className="play-titles">
        <strong>{title}</strong>
      </div>
      <span className="progress-mini">
        {step}/{total}
      </span>
    </header>
  );
}

function EndCard({ title, onHome }: { title: string; onHome: () => void }) {
  return (
    <div className="screen play-screen">
      <div className="done-card">
        <Confetti show />
        <h2>{title}</h2>
        <p className="he" lang="he" dir="rtl">
          כל הכבוד!
        </p>
        <button type="button" className="btn primary" onClick={onHome}>
          Home
        </button>
      </div>
    </div>
  );
}
