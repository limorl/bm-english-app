import { useEffect, useMemo, useRef, useState } from "react";
import { getUnit, WORD_BY_ID } from "../data/curriculum";
import { choicesFor, shuffle } from "../data/utils";
import { speakEnglish } from "../audio/speech";
import { WordArt } from "../illustrations/WordArt";
import { SpeakButton } from "../components/SpeakButton";
import { Hebrew } from "../components/Hebrew";
import { Stars } from "../components/Stars";
import { Confetti } from "../components/Confetti";
import {
  awardStars,
  getWordStats,
  hebrewOpacity,
  recordAnswer,
  weakWordsFor,
} from "../storage/progress";
import type { Progress, UnitId, Word } from "../types";

type Phase = "teach" | "practice" | "quiz" | "done";

function buildMix(progress: Progress, unitId: UnitId, n: number): Word[] {
  const unit = getUnit(unitId);
  const weak = weakWordsFor(progress, unitId)
    .map((id) => WORD_BY_ID[id])
    .filter((w): w is Word => Boolean(w));
  const unmastered = unit.words.filter((w) => getWordStats(progress, w.id).mastery < 4);
  const pool = shuffle(unmastered.length ? unmastered : unit.words);
  const review = shuffle(weak.filter((w) => w.unitId !== unitId));
  const out: Word[] = [];
  let i = 0;
  let j = 0;
  while (out.length < n) {
    if (review.length && out.length % 3 === 2) {
      out.push(review[j % review.length]);
      j += 1;
    } else {
      out.push(pool[i % pool.length]);
      i += 1;
    }
  }
  return out;
}

export function Play({
  unitId,
  progress,
  onUpdate,
  onHome,
}: {
  unitId: UnitId;
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const unit = getUnit(unitId);
  const [phase, setPhase] = useState<Phase>("teach");
  const [teachIndex, setTeachIndex] = useState(0);
  const [practice] = useState(() => buildMix(progress, unitId, 8));
  const [quiz] = useState(() => shuffle(unit.words).slice(0, 8));
  const [round, setRound] = useState(0);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [earned, setEarned] = useState(1);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const teachWord = unit.words[teachIndex];

  function goQuiz() {
    setRound(0);
    setQuizCorrect(0);
    setPhase("quiz");
  }

  function goPlay() {
    setRound(0);
    setPhase("practice");
  }

  function finishQuiz(correctCount: number) {
    const accuracy = correctCount / quiz.length;
    const next = awardStars(progressRef.current, unitId, accuracy);
    setEarned(next.stars[unitId] ?? 1);
    onUpdate(next);
    setPhase("done");
  }

  return (
    <div className="screen play-screen">
      <header className="play-head">
        <button type="button" className="icon-btn" onClick={onHome} aria-label="Home">
          ←
        </button>
        <div className="play-titles">
          <strong>
            {unit.emoji} {unit.titleEn}
          </strong>
          <span className="he" lang="he" dir="rtl">
            {unit.titleHe}
          </span>
        </div>
        <div className="phase-pills">
          <span className={phase === "teach" ? "on" : ""}>Learn</span>
          <button
            type="button"
            className={phase === "practice" ? "on" : ""}
            onClick={goPlay}
            disabled={phase === "practice" || phase === "quiz" || phase === "done"}
          >
            Play
          </button>
          <button
            type="button"
            className={phase === "quiz" || phase === "done" ? "on" : ""}
            onClick={goQuiz}
            disabled={phase === "quiz" || phase === "done"}
          >
            Quiz
          </button>
        </div>
      </header>
      {phase === "teach" || phase === "practice" ? (
        <button type="button" className="skip-quiz" onClick={goQuiz}>
          Skip to quiz · דלג לשאלון
        </button>
      ) : null}

      {phase === "teach" && teachWord ? (
        <TeachCard
          word={teachWord}
          mastery={getWordStats(progress, teachWord.id).mastery}
          step={teachIndex + 1}
          total={unit.words.length}
          onPrev={teachIndex > 0 ? () => setTeachIndex(teachIndex - 1) : undefined}
          onNext={() => {
            if (teachIndex + 1 >= unit.words.length) {
              setPhase("practice");
            } else {
              setTeachIndex(teachIndex + 1);
            }
          }}
        />
      ) : null}

      {phase === "practice" ? (
        <ChoiceRound
          key={`p-${round}`}
          word={practice[round]}
          pool={unit.words.concat(practice)}
          mode={round % 2 === 0 ? "listen" : "look"}
          index={round}
          total={practice.length}
          progress={progress}
          onUpdate={onUpdate}
          onDone={() => {
            if (round + 1 >= practice.length) {
              setRound(0);
              setPhase("quiz");
            } else setRound(round + 1);
          }}
        />
      ) : null}

      {phase === "quiz" ? (
        <ChoiceRound
          key={`q-${round}`}
          word={quiz[round]}
          pool={unit.words}
          mode="listen"
          index={round}
          total={quiz.length}
          progress={progress}
          onUpdate={onUpdate}
          quiz
          onDone={(correct) => {
            const nextCorrect = quizCorrect + (correct ? 1 : 0);
            setQuizCorrect(nextCorrect);
            if (round + 1 >= quiz.length) finishQuiz(nextCorrect);
            else setRound(round + 1);
          }}
        />
      ) : null}

      {phase === "done" ? (
        <Done
          name={progress.name}
          stars={earned}
          correct={quizCorrect}
          total={quiz.length}
          onHome={onHome}
          onAgain={() => {
            setTeachIndex(0);
            setRound(0);
            setQuizCorrect(0);
            setPhase("teach");
          }}
        />
      ) : null}
    </div>
  );
}

function TeachCard({
  word,
  mastery,
  step,
  total,
  onPrev,
  onNext,
}: {
  word: Word;
  mastery: number;
  step: number;
  total: number;
  onPrev?: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    speakEnglish(word.speak, word.id);
  }, [word.id, word.speak]);

  return (
    <div className="teach-layout">
      <button type="button" className="art-hit" onClick={() => speakEnglish(word.speak, word.id)}>
        <WordArt wordId={word.id} />
      </button>
      <div className="teach-copy">
        <p className="progress-mini">
          {step} / {total}
        </p>
        <h2 className="en-word">{word.en}</h2>
        <Hebrew text={word.he} opacity={hebrewOpacity(mastery)} />
        <SpeakButton text={word.speak} wordId={word.id} large />
        <div className="row-actions">
          {onPrev ? (
            <button type="button" className="btn ghost" onClick={onPrev}>
              Back · הקודם
            </button>
          ) : null}
          <button type="button" className="btn primary" onClick={onNext}>
            {step === total ? "Let’s play · יאללה" : "Next · הבא"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ChoiceRound({
  word,
  pool,
  mode,
  index,
  total,
  progress,
  onUpdate,
  onDone,
  quiz = false,
}: {
  word: Word;
  pool: Word[];
  mode: "listen" | "look";
  index: number;
  total: number;
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onDone: (correct: boolean) => void;
  quiz?: boolean;
}) {
  const options = useMemo(() => choicesFor(word, pool, 4), [word, pool]);
  const [misses, setMisses] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "good" | "again">("idle");
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    speakEnglish(word.speak, word.id);
  }, [word.id, word.speak]);

  function pick(choice: Word) {
    if (locked) return;
    const ok = choice.id === word.id;
    setPicked(choice.id);
    if (ok) {
      setStatus("good");
      setLocked(true);
      const next = recordAnswer(progress, word.id, true, misses === 0);
      onUpdate(next);
      window.setTimeout(() => onDone(misses === 0), 700);
    } else {
      const m = misses + 1;
      setMisses(m);
      setStatus("again");
      onUpdate(recordAnswer(progress, word.id, false, false));
      window.setTimeout(() => {
        setPicked(null);
        setStatus("idle");
      }, 650);
    }
  }

  const hint = misses >= 2;

  return (
    <div className="round">
      <p className="progress-mini">
        {quiz ? "Quiz" : "Practice"} · {index + 1}/{total}
      </p>
      {mode === "listen" ? (
        <button type="button" className="listen-prompt" onClick={() => speakEnglish(word.speak, word.id)}>
          <span className="big-speaker">🔊</span>
          Tap to hear
          <small className="he" lang="he" dir="rtl">
            לחץ לשמיעה
          </small>
        </button>
      ) : (
        <div className="look-prompt">
          <h2 className="en-word">{word.en}</h2>
          <SpeakButton text={word.speak} wordId={word.id} />
        </div>
      )}
      <div className={`choice-grid ${status}`}>
        {options.map((opt) => {
          const isRight = opt.id === word.id;
          const showHint = hint && isRight;
          const isPicked = picked === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`choice ${isPicked && status === "good" ? "good" : ""} ${isPicked && status === "again" ? "bad" : ""} ${showHint ? "hint" : ""}`}
              onClick={() => pick(opt)}
            >
              <WordArt wordId={opt.id} />
              <span className="choice-he-label" lang="he" dir="rtl">
                {opt.he}
              </span>
            </button>
          );
        })}
      </div>
      {status === "again" ? (
        <p className="coach">Try again · נסה שוב</p>
      ) : status === "good" ? (
        <p className="coach yes">Yes! · כל הכבוד</p>
      ) : (
        <p className="coach">&nbsp;</p>
      )}
    </div>
  );
}

function Done({
  name,
  stars,
  correct,
  total,
  onHome,
  onAgain,
}: {
  name: string;
  stars: number;
  correct: number;
  total: number;
  onHome: () => void;
  onAgain: () => void;
}) {
  const perfect = total > 0 && correct === total;
  return (
    <div className={`done-card ${perfect ? "perfect" : ""}`}>
      <Confetti show burst={perfect} />
      {perfect ? <p className="party-emoji" aria-hidden>🎉✨🏆✨🎉</p> : null}
      <h2>{perfect ? `Perfect, ${name}!` : `Great job, ${name}!`}</h2>
      <p className="he" lang="he" dir="rtl">
        {perfect ? "מושלם! כל התשובות נכונות" : "כל הכבוד!"}
      </p>
      <p className="quiz-score">
        {correct} / {total}
      </p>
      <Stars value={stars} size="lg" />
      <div className="row-actions">
        <button type="button" className="btn ghost" onClick={onAgain}>
          Play again
        </button>
        <button type="button" className="btn primary" onClick={onHome}>
          Home
        </button>
      </div>
    </div>
  );
}
