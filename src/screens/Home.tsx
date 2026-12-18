import { useRef } from "react";
import { COURSE_UNITS, courseIdForUnit, getUnit } from "../data/curriculum";
import { AvatarArt } from "../illustrations/AvatarArt";
import { Stars } from "../components/Stars";
import {
  courseStarSummary,
  isConversationUnit,
  isCourseUnitUnlocked,
  levelProgress,
  masteredCount,
  totalStars,
  totalWords,
} from "../storage/progress";
import type { CourseUnitId, GameKind, Progress } from "../types";
import { EXAM_WORDS } from "../data/exam";

export function Home({
  progress,
  onOpenCourse,
  onExam,
  onContinue,
  onGame,
  onSwitch,
  onParent,
  onEditLook,
}: {
  progress: Progress;
  onOpenCourse: (courseId: CourseUnitId) => void;
  onExam: () => void;
  onContinue: () => void;
  onGame: (kind: GameKind) => void;
  onSwitch: () => void;
  onParent: () => void;
  onEditLook: () => void;
}) {
  const continueId = progress.lastActivity?.unitId ?? progress.currentUnitId;
  const continueIsChat =
    progress.lastActivity?.phase === "chat" || isConversationUnit(continueId);
  const continueUnit = getUnit(continueId);
  const continueCourseId =
    progress.lastActivity?.courseId ?? courseIdForUnit(continueId);
  const continueCourse = COURSE_UNITS.find((c) => c.id === continueCourseId);
  const learned = masteredCount(progress);

  return (
    <div className="screen home-screen">
      <header className="home-top">
        <div className="who-row">
          <button type="button" className="avatar-edit-btn" onClick={onEditLook} aria-label="Change buddy">
            <AvatarArt id={progress.avatarId} color={progress.color} size={48} />
          </button>
          <button type="button" className="who-btn" onClick={onSwitch}>
            <span>
              <strong>{progress.name}</strong>
              <small>Switch player · החלף</small>
            </span>
          </button>
        </div>
        <div className="stats-pills">
          <span className="pill">Lv {progress.level}</span>
          <span className="pill">{progress.score} pts</span>
          <span className="pill">{progress.streak}🔥</span>
        </div>
      </header>

      <div className="level-bar" aria-hidden>
        <div className="level-fill" style={{ width: `${levelProgress(progress) * 100}%` }} />
      </div>

      <button type="button" className="continue-card" onClick={onContinue}>
        <span className="continue-kicker">Continue · המשך</span>
        <strong>
          {continueIsChat ? "🎧 Talk with the teacher" : `${continueUnit.emoji} ${continueUnit.titleEn}`}
        </strong>
        <span className="he" lang="he" dir="rtl">
          {continueIsChat ? "שיחה" : continueUnit.titleHe}
        </span>
        {continueCourse ? (
          <span className="continue-course">
            {continueCourse.emoji} {continueCourse.titleEn} · {continueCourse.titleHe}
          </span>
        ) : null}
      </button>

      <h2 className="section-title">Course · קורס</h2>
      <div className="course-grid">
        {COURSE_UNITS.map((course) => {
          const unlocked = isCourseUnitUnlocked(progress, course.id);
          const summary = courseStarSummary(progress, course);
          return (
            <button
              key={course.id}
              type="button"
              className={`course-card ${unlocked ? "" : "locked"}`}
              style={{ ["--card-accent" as string]: course.accent }}
              disabled={!unlocked}
              onClick={() => unlocked && onOpenCourse(course.id)}
            >
              <span className="unit-emoji">{unlocked ? course.emoji : "🔒"}</span>
              <span className="unit-title">{course.titleEn}</span>
              <span className="he unit-he" lang="he" dir="rtl">
                {course.titleHe}
              </span>
              {unlocked ? (
                <>
                  <Stars value={Math.min(3, Math.round((summary.earned / summary.max) * 3) || (summary.earned > 0 ? 1 : 0))} size="sm" />
                  <span className="course-meta">
                    {summary.levelsDone}/{summary.levelsTotal} · {summary.earned}★
                  </span>
                </>
              ) : (
                <span className="lock-hint">Finish Me first · קודם סיימו ״אני״</span>
              )}
            </button>
          );
        })}
      </div>

      <h2 className="section-title">Exam · מבחן</h2>
      <button
        type="button"
        className="course-card exam-card"
        style={{ ["--card-accent" as string]: "#e64980" }}
        onClick={onExam}
      >
        <span className="unit-emoji">📝</span>
        <span className="unit-title">Exam prep</span>
        <span className="he unit-he" lang="he" dir="rtl">
          הכנה למבחן - דצמבר 2026
        </span>
        <Stars value={progress.stars["exam-prep"] ?? 0} size="sm" />
        <span className="course-meta">{EXAM_WORDS.length} words · מילים</span>
      </button>

      <h2 className="section-title">Games · משחקים</h2>
      <div className="game-row">
        <button type="button" className="game-card" onClick={() => onGame("listen")}>
          🎧 Listen & tap
        </button>
        <button type="button" className="game-card" onClick={() => onGame("match")}>
          🖼️ Match
        </button>
        <button type="button" className="game-card" onClick={() => onGame("memory")}>
          🧠 Memory
        </button>
      </div>

      <p className="home-foot">
        {learned} / {totalWords()} words · {totalStars(progress)} stars
      </p>

      <GrownupHold onParent={onParent} />
    </div>
  );
}

function GrownupHold({ onParent }: { onParent: () => void }) {
  const timer = useRef<number | null>(null);
  function clear() {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }
  return (
    <button
      type="button"
      className="grownup-link"
      onPointerDown={() => {
        clear();
        timer.current = window.setTimeout(onParent, 850);
      }}
      onPointerUp={clear}
      onPointerCancel={clear}
      onPointerLeave={clear}
    >
      Hold for grown-ups · להורים
    </button>
  );
}
