import { useEffect, useMemo, useRef, useState } from "react";
import { CHAT_BY_COURSE, WORD_BY_ID, getCourseUnit } from "../data/curriculum";
import { shuffle } from "../data/utils";
import { speakEnglish } from "../audio/speech";
import { WordArt } from "../illustrations/WordArt";
import { SpeakButton } from "../components/SpeakButton";
import { Stars } from "../components/Stars";
import { Confetti } from "../components/Confetti";
import { awardChatStars } from "../storage/progress";
import type { CourseUnitId, Progress, Word } from "../types";

export function Chat({
  courseId,
  progress,
  onUpdate,
  onHome,
}: {
  courseId: CourseUnitId;
  progress: Progress;
  onUpdate: (p: Progress) => void;
  onHome: () => void;
}) {
  const course = getCourseUnit(courseId);
  const beats = CHAT_BY_COURSE[courseId] ?? [];
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [earned, setEarned] = useState(progress.stars[course.conversationId ?? "home-chat"] ?? 0);
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const beat = beats[index];

  function finish() {
    const chatId = course.conversationId ?? "home-chat";
    const next = awardChatStars(progressRef.current, chatId);
    setEarned(next.stars[chatId] ?? 3);
    onUpdate(next);
    setDone(true);
  }

  if (!beat || done) {
    return (
      <div className="screen play-screen chat-screen">
        <header className="play-head">
          <button type="button" className="icon-btn" onClick={onHome} aria-label="Home">
            ←
          </button>
          <div className="play-titles">
            <strong>🎧 Talk with the teacher</strong>
            <span className="he" lang="he" dir="rtl">
              שיחה עם המורה
            </span>
          </div>
        </header>
        <div className="done-card perfect">
          <Confetti show burst />
          <p className="party-emoji" aria-hidden>
            🎉✨🏆✨🎉
          </p>
          <h2>Perfect, {progress.name}!</h2>
          <p className="he" lang="he" dir="rtl">
            מושלם! סיימת את השיחה
          </p>
          <Stars value={earned || 3} size="lg" />
          <div className="row-actions">
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setIndex(0);
                setDone(false);
              }}
            >
              Play again
            </button>
            <button type="button" className="btn primary" onClick={onHome}>
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen play-screen chat-screen">
      <header className="play-head">
        <button type="button" className="icon-btn" onClick={onHome} aria-label="Home">
          ←
        </button>
        <div className="play-titles">
          <strong>🎧 Talk with the teacher</strong>
          <span className="he" lang="he" dir="rtl">
            שיחה עם המורה
          </span>
        </div>
        <span className="progress-mini">
          {index + 1}/{beats.length}
        </span>
      </header>
      <ChatBeat
        key={beat.id}
        beatId={beat.id}
        wordId={beat.wordId}
        speak={beat.speak}
        he={beat.he}
        choices={beat.choices}
        onCorrect={() => {
          if (index + 1 >= beats.length) finish();
          else setIndex(index + 1);
        }}
      />
    </div>
  );
}

function ChatBeat({
  beatId,
  wordId,
  speak,
  he,
  choices,
  onCorrect,
}: {
  beatId: string;
  wordId: string;
  speak: string;
  he: string;
  choices: { wordId: string; correct: boolean }[];
  onCorrect: () => void;
}) {
  const options = useMemo(() => {
    const words = choices
      .map((c) => {
        const word = WORD_BY_ID[c.wordId];
        return word ? { word, correct: c.correct } : null;
      })
      .filter((x): x is { word: Word; correct: boolean } => Boolean(x));
    return shuffle(words);
  }, [beatId, choices]);

  const [picked, setPicked] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "good" | "again">("idle");
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    speakEnglish(speak, wordId);
  }, [speak, wordId]);

  function pick(opt: { word: Word; correct: boolean }) {
    if (locked) return;
    setPicked(opt.word.id);
    if (opt.correct) {
      setStatus("good");
      setLocked(true);
      window.setTimeout(onCorrect, 900);
    } else {
      setStatus("again");
      window.setTimeout(() => {
        setPicked(null);
        setStatus("idle");
        speakEnglish(speak, wordId);
      }, 750);
    }
  }

  return (
    <div className="chat-beat">
      <div className="chat-teacher">
        <span className="teacher-face" aria-hidden>
          👩‍🏫
        </span>
        <button type="button" className="art-hit chat-teacher-art" onClick={() => speakEnglish(speak, wordId)}>
          <WordArt wordId={wordId} />
        </button>
        <SpeakButton text={speak} wordId={wordId} large />
        <p className="he" lang="he" dir="rtl">
          {he}
        </p>
      </div>
      <div className={`choice-grid chat-choices n-${options.length} ${status}`}>
        {options.map((opt) => {
          const isPicked = picked === opt.word.id;
          return (
            <button
              key={opt.word.id}
              type="button"
              className={`choice ${isPicked && status === "good" ? "good" : ""} ${isPicked && status === "again" ? "bad" : ""}`}
              onClick={() => pick(opt)}
            >
              <WordArt wordId={opt.word.id} />
              <span className="choice-he-label" lang="he" dir="rtl">
                {opt.word.he}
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
