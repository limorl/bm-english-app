import { getCourseUnit, getUnit } from "../data/curriculum";
import { Stars } from "../components/Stars";
import {
  isConversationUnlocked,
  isUnitUnlocked,
} from "../storage/progress";
import type { CourseUnitId, Progress, UnitId } from "../types";

export function UnitHub({
  courseId,
  progress,
  onBack,
  onPlay,
  onChat,
}: {
  courseId: CourseUnitId;
  progress: Progress;
  onBack: () => void;
  onPlay: (unitId: UnitId) => void;
  onChat: () => void;
}) {
  const course = getCourseUnit(courseId);
  const chatUnlocked = course.conversationId
    ? isConversationUnlocked(progress, courseId)
    : false;

  return (
    <div className="screen home-screen">
      <header className="play-head">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Home">
          ←
        </button>
        <div className="play-titles">
          <strong>
            {course.emoji} {course.titleEn}
          </strong>
          <span className="he" lang="he" dir="rtl">
            {course.titleHe}
          </span>
        </div>
      </header>

      <h2 className="section-title">Levels · שלבים</h2>
      <div className="unit-grid">
        {course.levelIds.map((id) => {
          const unit = getUnit(id);
          const unlocked = isUnitUnlocked(progress, id);
          const stars = progress.stars[id] ?? 0;
          return (
            <button
              key={id}
              type="button"
              className={`unit-card ${unlocked ? "" : "locked"}`}
              disabled={!unlocked}
              onClick={() => unlocked && onPlay(id)}
              style={{ ["--card-accent" as string]: unit.accent }}
            >
              <span className="unit-emoji">{unlocked ? unit.emoji : "🔒"}</span>
              <span className="unit-title">{unit.titleEn}</span>
              <span className="he unit-he" lang="he" dir="rtl">
                {unit.titleHe}
              </span>
              {unlocked ? (
                <Stars value={stars} size="sm" />
              ) : (
                <span className="lock-hint">Win a star first</span>
              )}
            </button>
          );
        })}
      </div>

      {course.conversationId ? (
        <>
          <h2 className="section-title">Talk · שיחה</h2>
          <button
            type="button"
            className={`unit-card talk-card ${chatUnlocked ? "" : "locked"}`}
            disabled={!chatUnlocked}
            onClick={() => chatUnlocked && onChat()}
            style={{ ["--card-accent" as string]: "#7b5ea7" }}
          >
            <span className="unit-emoji">{chatUnlocked ? "🎧" : "🔒"}</span>
            <span className="unit-title">Talk with the teacher</span>
            <span className="he unit-he" lang="he" dir="rtl">
              שיחה עם המורה
            </span>
            {chatUnlocked ? (
              <Stars value={progress.stars[course.conversationId] ?? 0} size="sm" />
            ) : (
              <span className="lock-hint">Get a star on every level first · קודם כוכב בכל שלב</span>
            )}
          </button>
        </>
      ) : null}
    </div>
  );
}
