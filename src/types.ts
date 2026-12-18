export type UnitId =
  | "greetings"
  | "numbers"
  | "colors"
  | "animals"
  | "family"
  | "food"
  | "body"
  | "verbs"
  | "phrases"
  | "home-rooms"
  | "home-clothes"
  | "home-morning"
  | "home-phrases-1"
  | "home-phrases-2"
  | "home-chat"
  | "exam-prep";

export type CourseUnitId = "me" | "home";

export interface Word {
  id: string;
  en: string;
  he: string;
  speak: string;
  unitId: UnitId;
}

export interface Unit {
  id: UnitId;
  titleEn: string;
  titleHe: string;
  emoji: string;
  accent: string;
  words: Word[];
}

export interface CourseUnit {
  id: CourseUnitId;
  titleEn: string;
  titleHe: string;
  emoji: string;
  accent: string;
  levelIds: UnitId[];
  conversationId?: UnitId;
}

export interface ChatChoice {
  wordId: string;
  correct: boolean;
}

export interface ChatBeat {
  id: string;
  wordId: string;
  speak: string;
  he: string;
  choices: ChatChoice[];
}

export interface WordStats {
  correct: number;
  attempts: number;
  mastery: number;
  lastSeen: number;
}

export interface LastActivity {
  unitId: UnitId;
  phase: "teach" | "practice" | "quiz" | "chat";
  courseId?: CourseUnitId;
}

export type AvatarId = "fox" | "bear" | "cat" | "dino" | "star" | "rocket";

export interface ProgressV1 {
  version: 1;
  name: string;
  nameKey: string;
  avatarId: AvatarId;
  color: string;
  score: number;
  level: number;
  currentUnitId: UnitId;
  stars: Partial<Record<UnitId, number>>;
  words: Record<string, WordStats>;
  streak: number;
  lastSessionDate: string;
  lastActivity: LastActivity | null;
  totalCorrect: number;
  totalAttempts: number;
  createdAt: string;
}

export type Progress = ProgressV1;

export interface StoreV1 {
  version: 1;
  activeNameKey: string | null;
  profiles: Record<string, Progress>;
}

export type Store = StoreV1;

export type GameKind = "listen" | "match" | "memory";

export type Route =
  | { id: "players" }
  | { id: "create" }
  | { id: "look" }
  | { id: "home" }
  | { id: "unit"; courseId: CourseUnitId }
  | { id: "play"; unitId: UnitId; courseId: CourseUnitId }
  | { id: "chat"; courseId: CourseUnitId }
  | { id: "game"; kind: GameKind }
  | { id: "exam" }
  | { id: "parent" };
