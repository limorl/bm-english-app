import { useEffect, useMemo, useRef, useState } from "react";
import { EXAM_PARTS, EXAM_UNIT_ID, EXAM_WORDS } from "../data/exam";
import { shuffle } from "../data/utils";
import { speakEnglish } from "../audio/speech";
import { WordArt } from "../illustrations/WordArt";
import { ExamSpeakQuestion } from "./ExamSpeakQuestion";
import { Stars } from "../components/Stars";
import { Confetti } from "../components/Confetti";
import { awardStars, recordAnswer } from "../storage/progress";
import type { Progress, Word } from "../types";

type Stage = "menu" | "round" | "end";
type Mode = "listen" | "speak";

interface RoundState {
  words: Word[];
  /** true when this round only repeats words missed before */
  retry: boolean;
}

/** 4 options: the word + 3 others from the exam list, never with the same Hebrew label. */
function examChoices(word: Word): Word[] {
  const usedHe = new Set([word.he]);
  const picks: Word[] = [];
  for (const cand of shuffle(EXAM_WORDS)) {
    if (picks.length >= 3) break;
    if (cand.id === word.id || usedHe.has(cand.he)) continue;
    usedHe.add(cand.he);
    picks.push(cand);
  }
  return shuffle([word, ...picks]);
}

export function ExamPrep({
  progress,
  onUpdate,
  onHome,
}: {
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const [stage, setStage] = useState<Stage>("menu");
  const [mode, setMode] = useState<Mode>("listen");
  const [partWords, setPartWords] = useState<Word[]>(EXAM_WORDS);
  const [round, setRound] = useState<RoundState>({ words: [], retry: false });
  const [index, setIndex] = useState(0);
  const [missed, setMissed] = useState<Word[]>([]);
  const [firstCorrect, setFirstCorrect] = useState(0);
  const [stillMissed, setStillMissed] = useState<Word[]>([]);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  function startRound(words: Word[], retry: boolean, all: Word[]) {
    if (!retry) setPartWords(all);
    setRound({ words: shuffle(words), retry });
    setIndex(0);
    setMissed([]);
    setStage("round");
  }

  function startAll() {
    setFirstCorrect(0);
    startRound(EXAM_WORDS, false, EXAM_WORDS);
  }

  function startPart(words: Word[]) {
    setFirstCorrect(0);
    startRound(words, false, words);
  }

  function handleAnswer(word: Word, correct: boolean) {
    onUpdate(recordAnswer(progressRef.current, word.id, correct, correct));
    const nextMissed = correct ? missed : [...missed, word];
    if (index + 1 < round.words.length) {
      setMissed(nextMissed);
      setIndex(index + 1);
      return;
    }
    setStillMissed(nextMissed);
    if (!round.retry) {
      const total = round.words.length;
      const correctCount = total - nextMissed.length;
      setFirstCorrect(correctCount);
      if (total === EXAM_WORDS.length) {
        onUpdate(awardStars(progressRef.current, EXAM_UNIT_ID, correctCount / total));
      }
    }
    setStage("end");
  }

  const stars = progress.stars[EXAM_UNIT_ID] ?? 0;

  return (
    <div className="screen play-screen exam-screen">
      <header className="play-head">
        <button
          type="button"
          className="icon-btn"
          onClick={() => (stage === "menu" ? onHome() : setStage("menu"))}
          aria-label="Back"
        >
          ←
        </button>
        <div className="play-titles">
          <strong>📝 Exam prep</strong>
          <span className="he" lang="he" dir="rtl">
            הכנה למבחן - דצמבר 2026
          </span>
        </div>
        <Stars value={stars} size="sm" />
      </header>

      {stage === "menu" ? (
        <ExamMenu
          stars={stars}
          mode={mode}
          onMode={setMode}
          onAll={startAll}
          onPart={(words) => startPart(words)}
        />
      ) : null}

      {stage === "round" && round.words[index] && mode === "speak" ? (
        <ExamSpeakQuestion
          key={"s-" + (round.retry ? "r-" : "f-") + index + "-" + round.words[index].id}
          word={round.words[index]}
          index={index}
          total={round.words.length}
          retry={round.retry}
          onResult={(ok) => handleAnswer(round.words[index], ok)}
        />
      ) : null}

      {stage === "round" && round.words[index] && mode === "listen" ? (
        <ExamQuestion
          key={(round.retry ? "r-" : "f-") + index + "-" + round.words[index].id}
          word={round.words[index]}
          index={index}
          total={round.words.length}
          retry={round.retry}
          onAnswer={(ok) => handleAnswer(round.words[index], ok)}
        />
      ) : null}

      {stage === "end" ? (
        <ExamEnd
          name={progress.name}
          retry={round.retry}
          correct={firstCorrect}
          total={partWords.length}
          missed={stillMissed}
          stars={stars}
          mode={mode}
          onRetryMissed={() => startRound(stillMissed, true, partWords)}
          onAgain={() => startRound(partWords, false, partWords)}
          onMenu={() => setStage("menu")}
          onHome={onHome}
        />
      ) : null}
    </div>
  );
}

function ExamMenu({
  stars,
  mode,
  onMode,
  onAll,
  onPart,
}: {
  stars: number;
  mode: Mode;
  onMode: (mode: Mode) => void;
  onAll: () => void;
  onPart: (words: Word[]) => void;
}) {
  return (
    <div className="exam-menu">
      <p className="he exam-menu-hint exam-mode-title" lang="he" dir="rtl">
        איך מתרגלים?
      </p>
      <div className="exam-modes" role="radiogroup" aria-label="Practice mode">
        <button
          type="button"
          role="radio"
          aria-checked={mode === "listen"}
          className={"exam-mode-btn" + (mode === "listen" ? " on" : "")}
          onClick={() => onMode("listen")}
        >
          <span className="exam-mode-emoji" aria-hidden>
            🎧
          </span>
          <span className="he exam-mode-he" lang="he" dir="rtl">
            שומעים ובוחרים
          </span>
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={mode === "speak"}
          className={"exam-mode-btn speak" + (mode === "speak" ? " on" : "")}
          onClick={() => onMode("speak")}
        >
          <span className="exam-mode-emoji" aria-hidden>
            🎤
          </span>
          <span className="he exam-mode-he" lang="he" dir="rtl">
            אומרים את המילה
          </span>
        </button>
      </div>
      <button
        type="button"
        className={"exam-all-btn" + (mode === "speak" ? " speak" : "")}
        onClick={onAll}
      >
        <span className="exam-all-emoji" aria-hidden>
          {mode === "speak" ? "🎤" : "🔊"}
        </span>
        <span className="he exam-all-he" lang="he" dir="rtl">
          כל המילים · {EXAM_WORDS.length}
        </span>
        <Stars value={stars} size="sm" />
      </button>
      <p className="he exam-menu-hint" lang="he" dir="rtl">
        או לתרגל חלק קטן:
      </p>
      <div className="exam-parts">
        {EXAM_PARTS.map((part) => (
          <button
            key={part.id}
            type="button"
            className="exam-part-btn"
            onClick={() => onPart(part.words)}
          >
            <span className="unit-emoji" aria-hidden>
              {part.emoji}
            </span>
            <span className="he exam-part-he" lang="he" dir="rtl">
              {part.titleHe}
            </span>
            <span className="exam-part-count">{part.words.length}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ExamQuestion({
  word,
  index,
  total,
  retry,
  onAnswer,
}: {
  word: Word;
  index: number;
  total: number;
  retry: boolean;
  onAnswer: (correct: boolean) => void;
}) {
  const options = useMemo(() => examChoices(word), [word]);
  const [picked, setPicked] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => speakEnglish(word.speak, word.id), 250);
    return () => {
      window.clearTimeout(t);
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [word.id, word.speak]);

  function pick(choice: Word) {
    if (answered) return;
    const ok = choice.id === word.id;
    setPicked(choice.id);
    setAnswered(true);
    timer.current = window.setTimeout(() => onAnswer(ok), ok ? 900 : 1800);
  }

  const wasRight = answered && picked === word.id;

  return (
    <div className="round exam-round">
      <p className="progress-mini">
        {retry ? "🔁 " : ""}
        {index + 1}/{total}
      </p>
      <button
        type="button"
        className="listen-prompt exam-listen"
        onClick={() => speakEnglish(word.speak, word.id)}
        aria-label="Hear the word again"
      >
        <span className="big-speaker" aria-hidden>
          🔊
        </span>
        <small className="he" lang="he" dir="rtl">
          לחץ לשמוע שוב
        </small>
      </button>
      <div className="choice-grid exam-grid">
        {options.map((opt) => {
          const isRight = opt.id === word.id;
          const isPicked = picked === opt.id;
          const cls = !answered ? "" : isRight ? "good" : isPicked ? "bad" : "exam-dim";
          return (
            <button
              key={opt.id}
              type="button"
              className={"choice " + cls}
              onClick={() => pick(opt)}
              disabled={answered}
            >
              <WordArt wordId={opt.id} />
              <span className="choice-he-label" lang="he" dir="rtl">
                {opt.he}
              </span>
            </button>
          );
        })}
      </div>
      {answered ? (
        wasRight ? (
          <p className="coach yes">⭐ כל הכבוד!</p>
        ) : (
          <p className="coach exam-coach-no">כמעט! התשובה הנכונה מסומנת בירוק 💚</p>
        )
      ) : (
        <p className="coach">&nbsp;</p>
      )}
    </div>
  );
}

function ExamEnd({
  name,
  retry,
  correct,
  total,
  missed,
  stars,
  mode,
  onRetryMissed,
  onAgain,
  onMenu,
  onHome,
}: {
  name: string;
  retry: boolean;
  correct: number;
  total: number;
  missed: Word[];
  stars: number;
  mode: Mode;
  onRetryMissed: () => void;
  onAgain: () => void;
  onMenu: () => void;
  onHome: () => void;
}) {
  const allDone = missed.length === 0;
  const perfect = allDone && !retry && correct === total;

  return (
    <div className={"done-card exam-end " + (allDone ? "perfect" : "")}>
      <Confetti show={allDone} burst={allDone} />
      {allDone ? (
        <p className="party-emoji" aria-hidden>
          🎉✨🏆✨🎉
        </p>
      ) : (
        <p className="party-emoji" aria-hidden>
          💪
        </p>
      )}
      <h2>{perfect ? "Perfect, " + name + "!" : allDone ? "Great job, " + name + "!" : "Good job, " + name + "!"}</h2>
      {!retry ? (
        <>
          <p className="quiz-score">
            {correct} / {total}
          </p>
          <p className="he exam-score-he" lang="he" dir="rtl">
            {correct} נכונות מתוך {total}
          </p>
        </>
      ) : (
        <p className="he exam-score-he" lang="he" dir="rtl">
          בסיבוב הראשון: {correct} נכונות מתוך {total}
        </p>
      )}
      {allDone ? (
        <p className="he exam-msg" lang="he" dir="rtl">
          {retry ? "מעולה! עכשיו כל המילים נכונות! 🌟" : "מושלם! כל התשובות נכונות 🌟"}
        </p>
      ) : (
        <>
          <p className="he exam-msg" lang="he" dir="rtl">
            {retry
              ? "עוד קצת! נשארו " + missed.length + " מילים. בוא ננסה אותן שוב 💪"
              : "כמעט! טעית ב־" + missed.length + " מילים. בוא נתרגל אותן שוב עד שהכול יהיה נכון 💪"}
          </p>
          <div className="exam-missed">
            {missed.map((w) => (
              <button
                key={w.id}
                type="button"
                className="exam-missed-item"
                onClick={() => speakEnglish(w.speak, w.id)}
                aria-label="Hear this word"
              >
                <WordArt wordId={w.id} />
                <span className="choice-he-label" lang="he" dir="rtl">
                  {w.he}
                </span>
                <span className="exam-missed-speaker" aria-hidden>
                  🔊
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      {!retry && total === EXAM_WORDS.length ? <Stars value={stars} size="lg" /> : null}
      <div className="row-actions">
        {!allDone ? (
          <button type="button" className="btn primary exam-retry-btn" onClick={onRetryMissed}>
            {mode === "speak" ? "🔁 ננסה שוב את המילים שלא הצלחתי" : "🔁 ננסה שוב את המילים שטעיתי"}
          </button>
        ) : (
          <button type="button" className="btn primary" onClick={onAgain}>
            🔁 עוד פעם
          </button>
        )}
        <button type="button" className="btn ghost" onClick={onMenu}>
          📝 בחירת חלק
        </button>
        <button type="button" className="btn ghost" onClick={onHome}>
          🏠 הבית
        </button>
      </div>
    </div>
  );
}
