import {
  COURSE_UNITS,
  UNIT_ORDER,
  courseIdForUnit,
  getCourseUnit,
  getUnit,
  isConversationUnit,
  playableUnits,
  previousUnitId,
} from "../data/curriculum";

import type {
  AvatarId,
  CourseUnit,
  CourseUnitId,
  Progress,
  UnitId,
  WordStats,
} from "../types";

export { isConversationUnit };

export function todayStamp(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function emptyWord(): WordStats {
  return { correct: 0, attempts: 0, mastery: 0, lastSeen: 0 };
}

export function createProgress(
  name: string,
  nameKey: string,
  avatarId: AvatarId,
  color: string,
): Progress {
  return {
    version: 1,
    name,
    nameKey,
    avatarId,
    color,
    score: 0,
    level: 1,
    currentUnitId: "greetings",
    stars: {},
    words: {},
    streak: 1,
    lastSessionDate: todayStamp(),
    lastActivity: null,
    totalCorrect: 0,
    totalAttempts: 0,
    createdAt: new Date().toISOString(),
  };
}

export function isProgressShape(value: unknown): value is Progress {
  if (!value || typeof value !== "object") return false;
  const p = value as Record<string, unknown>;
  return (
    p.version === 1 &&
    typeof p.name === "string" &&
    typeof p.score === "number" &&
    typeof p.level === "number" &&
    typeof p.currentUnitId === "string" &&
    typeof p.words === "object" &&
    p.words !== null
  );
}

export function touchSession(progress: Progress): Progress {
  const today = todayStamp();
  if (progress.lastSessionDate === today) return progress;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = yesterday.getFullYear();
  const m = String(yesterday.getMonth() + 1).padStart(2, "0");
  const d = String(yesterday.getDate()).padStart(2, "0");
  const yStamp = `${y}-${m}-${d}`;
  const streak = progress.lastSessionDate === yStamp ? progress.streak + 1 : 1;
  return { ...progress, lastSessionDate: today, streak };
}

export function getWordStats(progress: Progress, wordId: string): WordStats {
  return progress.words[wordId] ?? emptyWord();
}

export function hebrewOpacity(mastery: number): number {
  if (mastery >= 5) return 0;
  if (mastery >= 4) return 0.18;
  if (mastery >= 3) return 0.38;
  if (mastery >= 2) return 0.58;
  if (mastery >= 1) return 0.78;
  return 1;
}

export function isWordMastered(stats: WordStats): boolean {
  return stats.mastery >= 4 && stats.correct >= 3;
}

export function isWordWeak(stats: WordStats): boolean {
  return (
    stats.attempts > 0 &&
    (stats.mastery < 3 || stats.correct / stats.attempts < 0.6)
  );
}

export function recordAnswer(
  progress: Progress,
  wordId: string,
  correct: boolean,
  firstTry: boolean,
): Progress {
  const prev = getWordStats(progress, wordId);
  const mastery = correct
    ? Math.min(5, prev.mastery + (firstTry ? 1 : 0.5))
    : Math.max(0, prev.mastery - 1);
  const words = {
    ...progress.words,
    [wordId]: {
      correct: prev.correct + (correct ? 1 : 0),
      attempts: prev.attempts + 1,
      mastery,
      lastSeen: Date.now(),
    },
  };
  const gained = correct ? (firstTry ? 12 : 6) : 0;
  const score = progress.score + gained;
  const level = 1 + Math.floor(score / 80);
  return {
    ...progress,
    words,
    score,
    level,
    totalCorrect: progress.totalCorrect + (correct ? 1 : 0),
    totalAttempts: progress.totalAttempts + 1,
  };
}

export function awardStars(
  progress: Progress,
  unitId: UnitId,
  accuracy: number,
): Progress {
  const earned = accuracy >= 0.9 ? 3 : accuracy >= 0.7 ? 2 : 1;
  const prev = progress.stars[unitId] ?? 0;
  const stars = Math.max(prev, earned);
  if (unitId === "exam-prep") {
    // Exam practice should not change where "Continue" takes the kid.
    return {
      ...progress,
      stars: { ...progress.stars, [unitId]: Math.max(prev, earned) },
    };
  }
  const nextId = nextUnlocked(unitId, stars);
  return {
    ...progress,
    stars: { ...progress.stars, [unitId]: stars },
    currentUnitId: nextId,
    lastActivity: {
      unitId,
      phase: "quiz",
      courseId: courseIdForUnit(unitId),
    },
  };
}

export function awardChatStars(progress: Progress, unitId: UnitId): Progress {
  const prev = progress.stars[unitId] ?? 0;
  const stars = Math.max(prev, 3);
  const score = progress.score + (prev < 3 ? 24 : 0);
  return {
    ...progress,
    stars: { ...progress.stars, [unitId]: stars },
    score,
    level: 1 + Math.floor(score / 80),
    lastActivity: {
      unitId,
      phase: "chat",
      courseId: courseIdForUnit(unitId),
    },
  };
}

function nextUnlocked(justFinished: UnitId, stars: number): UnitId {
  if (stars < 1) return justFinished;
  const i = UNIT_ORDER.indexOf(justFinished);
  if (i < 0 || i >= UNIT_ORDER.length - 1) return justFinished;
  return UNIT_ORDER[i + 1];
}

export function isUnitUnlocked(progress: Progress, unitId: UnitId): boolean {
  if (unitId === UNIT_ORDER[0]) return true;
  const prev = previousUnitId(unitId);
  if (!prev) return true;
  return (progress.stars[prev] ?? 0) >= 1;
}

export function isCourseUnitUnlocked(
  progress: Progress,
  courseId: CourseUnitId,
): boolean {
  const idx = COURSE_UNITS.findIndex((c) => c.id === courseId);
  if (idx <= 0) return true;
  const prev = COURSE_UNITS[idx - 1];
  return prev.levelIds.every((id) => (progress.stars[id] ?? 0) >= 1);
}

export function isConversationUnlocked(
  progress: Progress,
  courseId: CourseUnitId,
): boolean {
  const course = getCourseUnit(courseId);
  if (!course.conversationId) return false;
  return course.levelIds.every((id) => (progress.stars[id] ?? 0) >= 1);
}

export function courseStarSummary(
  progress: Progress,
  course: CourseUnit,
): { earned: number; max: number; levelsDone: number; levelsTotal: number } {
  const ids = [
    ...course.levelIds,
    ...(course.conversationId ? [course.conversationId] : []),
  ];
  const earned = ids.reduce((n, id) => n + (progress.stars[id] ?? 0), 0);
  const levelsDone = course.levelIds.filter(
    (id) => (progress.stars[id] ?? 0) >= 1,
  ).length;
  return {
    earned,
    max: ids.length * 3,
    levelsDone,
    levelsTotal: course.levelIds.length,
  };
}

export function unitAccuracy(progress: Progress, unitId: UnitId): number {
  const words = getUnit(unitId).words;
  let c = 0;
  let a = 0;
  for (const word of words) {
    const s = getWordStats(progress, word.id);
    c += s.correct;
    a += s.attempts;
  }
  return a === 0 ? 0 : c / a;
}

export function masteredCount(progress: Progress): number {
  return Object.values(progress.words).filter(isWordMastered).length;
}

export function totalWords(): number {
  return playableUnits().reduce((n, u) => n + u.words.length, 0);
}

export function weakWordsFor(
  progress: Progress,
  unitId: UnitId,
  extraFromPast = true,
): string[] {
  const ids: string[] = [];
  const unitIndex = UNIT_ORDER.indexOf(unitId);
  const pool = extraFromPast
    ? playableUnits()
        .filter((u) => UNIT_ORDER.indexOf(u.id) <= unitIndex)
        .flatMap((u) => u.words)
    : getUnit(unitId).words;
  for (const word of pool) {
    const s = getWordStats(progress, word.id);
    if (isWordWeak(s)) ids.push(word.id);
  }
  return ids;
}

export function overallAccuracy(progress: Progress): number {
  if (progress.totalAttempts === 0) return 0;
  return progress.totalCorrect / progress.totalAttempts;
}

export function levelProgress(progress: Progress): number {
  return (progress.score % 80) / 80;
}

export function totalStars(progress: Progress): number {
  return Object.values(progress.stars).reduce((n, s) => n + (s ?? 0), 0);
}
