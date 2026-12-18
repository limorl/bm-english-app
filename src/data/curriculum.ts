import type {
  ChatBeat,
  CourseUnit,
  CourseUnitId,
  Unit,
  UnitId,
  Word,
} from "../types";

function w(
  unitId: UnitId,
  id: string,
  en: string,
  he: string,
  speak = en,
): Word {
  return { id, en, he, speak, unitId };
}

export const UNITS: Unit[] = [
  {
    id: "greetings",
    titleEn: "Hello",
    titleHe: "שלום",
    emoji: "👋",
    accent: "#ff7a45",
    words: [
      w("greetings", "hello", "hello", "שלום"),
      w("greetings", "hi", "hi", "היי"),
      w("greetings", "my-name-is", "my name is", "קוראים לי"),
      w("greetings", "yes", "yes", "כן"),
      w("greetings", "no", "no", "לא"),
      w("greetings", "please", "please", "בבקשה"),
      w("greetings", "thank-you", "thank you", "תודה"),
      w("greetings", "goodbye", "goodbye", "להתראות"),
      w("greetings", "good-morning", "good morning", "בוקר טוב"),
      w("greetings", "how-are-you", "how are you?", "מה שלומך?"),
    ],
  },
  {
    id: "numbers",
    titleEn: "Numbers",
    titleHe: "מספרים",
    emoji: "🔢",
    accent: "#4da8da",
    words: [
      w("numbers", "one", "one", "אחד"),
      w("numbers", "two", "two", "שתיים"),
      w("numbers", "three", "three", "שלוש"),
      w("numbers", "four", "four", "ארבע"),
      w("numbers", "five", "five", "חמש"),
      w("numbers", "six", "six", "שש"),
      w("numbers", "seven", "seven", "שבע"),
      w("numbers", "eight", "eight", "שמונה"),
      w("numbers", "nine", "nine", "תשע"),
      w("numbers", "ten", "ten", "עשר"),
    ],
  },
  {
    id: "colors",
    titleEn: "Colors",
    titleHe: "צבעים",
    emoji: "🎨",
    accent: "#7b5ea7",
    words: [
      w("colors", "red", "red", "אדום"),
      w("colors", "blue", "blue", "כחול"),
      w("colors", "yellow", "yellow", "צהוב"),
      w("colors", "green", "green", "ירוק"),
      w("colors", "orange", "orange", "כתום"),
      w("colors", "purple", "purple", "סגול"),
      w("colors", "pink", "pink", "ורוד"),
      w("colors", "black", "black", "שחור"),
      w("colors", "white", "white", "לבן"),
      w("colors", "brown", "brown", "חום"),
    ],
  },
  {
    id: "animals",
    titleEn: "Animals",
    titleHe: "חיות",
    emoji: "🐾",
    accent: "#2ec4b6",
    words: [
      w("animals", "cat", "cat", "חתול"),
      w("animals", "dog", "dog", "כלב"),
      w("animals", "bird", "bird", "ציפור"),
      w("animals", "fish", "fish", "דג"),
      w("animals", "rabbit", "rabbit", "ארנב"),
      w("animals", "elephant", "elephant", "פיל"),
      w("animals", "lion", "lion", "אריה"),
      w("animals", "monkey", "monkey", "קוף"),
      w("animals", "duck", "duck", "ברווז"),
      w("animals", "horse", "horse", "סוס"),
    ],
  },
  {
    id: "family",
    titleEn: "Family",
    titleHe: "משפחה",
    emoji: "👨‍👩‍👧",
    accent: "#f4a261",
    words: [
      w("family", "mom", "mom", "אמא"),
      w("family", "dad", "dad", "אבא"),
      w("family", "brother", "brother", "אח"),
      w("family", "sister", "sister", "אחות"),
      w("family", "baby", "baby", "תינוק"),
      w("family", "grandma", "grandma", "סבתא"),
      w("family", "grandpa", "grandpa", "סבא"),
      w("family", "family", "family", "משפחה"),
      w("family", "me", "me", "אני"),
      w("family", "friend", "friend", "חבר"),
    ],
  },
  {
    id: "food",
    titleEn: "Food",
    titleHe: "אוכל",
    emoji: "🍎",
    accent: "#e76f51",
    words: [
      w("food", "apple", "apple", "תפוח"),
      w("food", "banana", "banana", "בננה"),
      w("food", "bread", "bread", "לחם"),
      w("food", "milk", "milk", "חלב"),
      w("food", "water", "water", "מים"),
      w("food", "cookie", "cookie", "עוגייה"),
      w("food", "pizza", "pizza", "פיצה"),
      w("food", "egg", "egg", "ביצה"),
      w("food", "cheese", "cheese", "גבינה"),
      w("food", "juice", "juice", "מיץ"),
    ],
  },
  {
    id: "body",
    titleEn: "Body",
    titleHe: "גוף",
    emoji: "🧍",
    accent: "#e9c46a",
    words: [
      w("body", "head", "head", "ראש"),
      w("body", "eyes", "eyes", "עיניים"),
      w("body", "nose", "nose", "אף"),
      w("body", "mouth", "mouth", "פה"),
      w("body", "ears", "ears", "אוזניים"),
      w("body", "hands", "hands", "ידיים"),
      w("body", "feet", "feet", "רגליים"),
      w("body", "tummy", "tummy", "בטן"),
      w("body", "hair", "hair", "שיער"),
      w("body", "arms", "arms", "זרועות"),
    ],
  },
  {
    id: "verbs",
    titleEn: "I can…",
    titleHe: "פעלים",
    emoji: "⚡",
    accent: "#3ddc97",
    words: [
      w("verbs", "run", "run", "לרוץ"),
      w("verbs", "jump", "jump", "לקפוץ"),
      w("verbs", "eat", "eat", "לאכול"),
      w("verbs", "sleep", "sleep", "לישון"),
      w("verbs", "play", "play", "לשחק"),
      w("verbs", "sit", "sit", "לשבת"),
      w("verbs", "stand", "stand", "לעמוד"),
      w("verbs", "walk", "walk", "ללכת"),
      w("verbs", "drink", "drink", "לשתות"),
      w("verbs", "clap", "clap", "למחוא כפיים"),
    ],
  },
  {
    id: "phrases",
    titleEn: "Phrases",
    titleHe: "משפטים",
    emoji: "💬",
    accent: "#5c7cfa",
    words: [
      w("phrases", "i-like", "I like it", "אני אוהב את זה"),
      w("phrases", "i-see", "I see a cat", "אני רואה חתול"),
      w("phrases", "i-am-happy", "I am happy", "אני שמח"),
      w("phrases", "this-is", "this is mine", "זה שלי"),
      w("phrases", "i-want", "I want more", "אני רוצה עוד"),
      w("phrases", "i-can", "I can jump", "אני יכול לקפוץ"),
      w("phrases", "lets-go", "let's go", "יאללה, בואו נלך"),
      w("phrases", "come-here", "come here", "בוא לכאן"),
      w("phrases", "i-am-hungry", "I am hungry", "אני רעב"),
      w("phrases", "good-night", "good night", "לילה טוב"),
    ],
  },
  {
    id: "home-rooms",
    titleEn: "Rooms",
    titleHe: "חדרים",
    emoji: "🏠",
    accent: "#c77d4a",
    words: [
      w("home-rooms", "house", "house", "בית"),
      w("home-rooms", "room", "room", "חדר"),
      w("home-rooms", "kitchen", "kitchen", "מטבח"),
      w("home-rooms", "bathroom", "bathroom", "אמבטיה"),
      w("home-rooms", "bedroom", "bedroom", "חדר שינה"),
      w("home-rooms", "door", "door", "דלת"),
      w("home-rooms", "window", "window", "חלון"),
      w("home-rooms", "bed", "bed", "מיטה"),
      w("home-rooms", "table", "table", "שולחן"),
      w("home-rooms", "chair", "chair", "כיסא"),
      w("home-rooms", "sofa", "sofa", "ספה"),
    ],
  },
  {
    id: "home-clothes",
    titleEn: "Clothes",
    titleHe: "בגדים",
    emoji: "👕",
    accent: "#4d96ff",
    words: [
      w("home-clothes", "shirt", "shirt", "חולצה"),
      w("home-clothes", "pants", "pants", "מכנסיים"),
      w("home-clothes", "shoes", "shoes", "נעליים"),
      w("home-clothes", "socks", "socks", "גרביים"),
      w("home-clothes", "hat", "hat", "כובע"),
      w("home-clothes", "coat", "coat", "מעיל"),
      w("home-clothes", "bag", "bag", "תיק"),
      w("home-clothes", "dress", "dress", "שמלה"),
      w("home-clothes", "pajamas", "pajamas", "פיג'מה"),
      w("home-clothes", "shorts", "shorts", "מכנסיים קצרים"),
    ],
  },
  {
    id: "home-morning",
    titleEn: "Morning",
    titleHe: "בוקר",
    emoji: "🌅",
    accent: "#ffa62b",
    words: [
      w("home-morning", "wake-up", "wake up", "להתעורר"),
      w("home-morning", "wash", "wash", "לרחוץ"),
      w("home-morning", "brush", "brush", "לצחצח"),
      w("home-morning", "eat-breakfast", "eat breakfast", "לאכול ארוחת בוקר"),
      w("home-morning", "toothbrush", "toothbrush", "מברשת שיניים"),
      w("home-morning", "soap", "soap", "סבון"),
      w("home-morning", "towel", "towel", "מגבת"),
      w("home-morning", "comb", "comb", "מסרק"),
      w("home-morning", "get-dressed", "get dressed", "להתלבש"),
      w("home-morning", "breakfast", "breakfast", "ארוחת בוקר"),
    ],
  },
  {
    id: "home-phrases-1",
    titleEn: "At home",
    titleHe: "בבית",
    emoji: "💬",
    accent: "#6c63ff",
    words: [
      w("home-phrases-1", "this-is-my-house", "This is my house", "זה הבית שלי"),
      w("home-phrases-1", "i-am-in-the-kitchen", "I am in the kitchen", "אני במטבח"),
      w("home-phrases-1", "where-is-my-bag", "Where is my bag?", "איפה התיק שלי?"),
      w("home-phrases-1", "i-put-on-my-shoes", "I put on my shoes", "אני נועל את הנעליים"),
      w("home-phrases-1", "good-morning-mom", "Good morning, Mom", "בוקר טוב, אמא"),
      w("home-phrases-1", "i-wash-my-hands", "I wash my hands", "אני שוטף את הידיים"),
      w("home-phrases-1", "lets-go-now", "Let's go now", "יאללה, בואו נלך"),
      w("home-phrases-1", "i-like-my-bed", "I like my bed", "אני אוהב את המיטה שלי"),
      w("home-phrases-1", "the-door-is-open", "The door is open", "הדלת פתוחה"),
    ],
  },
  {
    id: "home-phrases-2",
    titleEn: "Let's talk",
    titleHe: "נדבר",
    emoji: "🗣️",
    accent: "#e85d04",
    words: [
      w("home-phrases-2", "i-see-my-shoes", "I see my shoes", "אני רואה את הנעליים שלי"),
      w("home-phrases-2", "please-open-the-door", "Please open the door", "בבקשה תפתח את הדלת"),
      w("home-phrases-2", "i-want-my-hat", "I want my hat", "אני רוצה את הכובע שלי"),
      w("home-phrases-2", "come-here-dad", "Come here, Dad", "בוא לכאן, אבא"),
      w("home-phrases-2", "i-am-hungry-lets-eat", "I am hungry, let's eat", "אני רעב, בואו נאכל"),
      w("home-phrases-2", "my-socks-are-red", "My socks are red", "הגרביים שלי אדומות"),
      w("home-phrases-2", "sit-on-the-chair", "Sit on the chair", "שב על הכיסא"),
      w("home-phrases-2", "i-can-jump-in-my-room", "I can jump in my room", "אני יכול לקפוץ בחדר שלי"),
      w("home-phrases-2", "where-is-the-bathroom", "Where is the bathroom?", "איפה האמבטיה?"),
      w("home-phrases-2", "this-is-my-bedroom", "This is my bedroom", "זה חדר השינה שלי"),
    ],
  },
  {
    id: "home-chat",
    titleEn: "Talk",
    titleHe: "שיחה",
    emoji: "🎧",
    accent: "#7b5ea7",
    words: [
      w("home-chat", "chat-home-1", "Good morning! How are you?", "בוקר טוב! מה שלומך?"),
      w("home-chat", "chat-home-2", "Let's get ready. What do you put on first?", "בואו נתכונן. מה לובשים קודם?"),
      w("home-chat", "chat-home-3", "Where is your bag?", "איפה התיק שלך?"),
      w("home-chat", "chat-home-4", "Wash your hands, please.", "בבקשה תשטוף ידיים."),
      w("home-chat", "chat-home-5", "Do you want breakfast?", "רוצה ארוחת בוקר?"),
      w("home-chat", "chat-home-6", "Great. Let's go!", "יופי! יאללה נלך!"),
      w("home-chat", "chat-home-7", "Have a good day!", "שיהיה לך יום נעים!"),
      w("home-chat", "i-am-sleepy", "I am sleepy", "אני עייף"),
      w("home-chat", "i-see-it", "I see it", "אני רואה אותו"),
      w("home-chat", "in-the-kitchen", "in the kitchen", "במטבח"),
      w("home-chat", "i-dont-know", "I don't know", "אני לא יודע"),
      w("home-chat", "yes-please", "Yes, please", "כן, בבקשה"),
    ],
  },
  {
    id: "exam-prep",
    titleEn: "Exam prep",
    titleHe: "הכנה למבחן - דצמבר 2026",
    emoji: "📝",
    accent: "#e64980",
    words: [],
  },
];

export const COURSE_UNITS: CourseUnit[] = [
  {
    id: "me",
    titleEn: "Me",
    titleHe: "אני",
    emoji: "🧒",
    accent: "#ff7a45",
    levelIds: [
      "greetings",
      "numbers",
      "colors",
      "animals",
      "family",
      "food",
      "body",
      "verbs",
      "phrases",
    ],
  },
  {
    id: "home",
    titleEn: "Home",
    titleHe: "בית",
    emoji: "🏠",
    accent: "#5c7cfa",
    levelIds: [
      "home-rooms",
      "home-clothes",
      "home-morning",
      "home-phrases-1",
      "home-phrases-2",
    ],
    conversationId: "home-chat",
  },
];

export const HOME_CHAT: ChatBeat[] = [
  {
    id: "chat-home-1",
    wordId: "chat-home-1",
    speak: "Good morning! How are you?",
    he: "בוקר טוב! מה שלומך?",
    choices: [
      { wordId: "i-am-happy", correct: true },
      { wordId: "i-am-hungry", correct: false },
      { wordId: "i-am-sleepy", correct: false },
    ],
  },
  {
    id: "chat-home-2",
    wordId: "chat-home-2",
    speak: "Let's get ready. What do you put on first?",
    he: "בואו נתכונן. מה לובשים קודם?",
    choices: [
      { wordId: "shirt", correct: true },
      { wordId: "shoes", correct: false },
      { wordId: "hat", correct: false },
    ],
  },
  {
    id: "chat-home-3",
    wordId: "chat-home-3",
    speak: "Where is your bag?",
    he: "איפה התיק שלך?",
    choices: [
      { wordId: "i-see-it", correct: true },
      { wordId: "in-the-kitchen", correct: false },
      { wordId: "i-dont-know", correct: false },
    ],
  },
  {
    id: "chat-home-4",
    wordId: "chat-home-4",
    speak: "Wash your hands, please.",
    he: "בבקשה תשטוף ידיים.",
    choices: [
      { wordId: "i-wash-my-hands", correct: true },
      { wordId: "jump", correct: false },
      { wordId: "sleep", correct: false },
    ],
  },
  {
    id: "chat-home-5",
    wordId: "chat-home-5",
    speak: "Do you want breakfast?",
    he: "רוצה ארוחת בוקר?",
    choices: [
      { wordId: "yes-please", correct: true },
      { wordId: "i-want-my-hat", correct: false },
      { wordId: "good-night", correct: false },
    ],
  },
  {
    id: "chat-home-6",
    wordId: "chat-home-6",
    speak: "Great. Let's go!",
    he: "יופי! יאללה נלך!",
    choices: [
      { wordId: "lets-go", correct: true },
      { wordId: "goodbye", correct: false },
      { wordId: "sit", correct: false },
    ],
  },
  {
    id: "chat-home-7",
    wordId: "chat-home-7",
    speak: "Have a good day!",
    he: "שיהיה לך יום נעים!",
    choices: [
      { wordId: "thank-you", correct: true },
      { wordId: "i-am-sleepy", correct: false },
      { wordId: "door", correct: false },
    ],
  },
];

export const CHAT_BY_COURSE: Partial<Record<CourseUnitId, ChatBeat[]>> = {
  home: HOME_CHAT,
};

/** Learning path order (Unit 1, Unit 2 …). Exam prep is separate and always open. */
export const UNIT_ORDER: UnitId[] = UNITS.map((u) => u.id).filter(
  (id) => id !== "exam-prep",
);

export const WORD_BY_ID: Record<string, Word> = Object.fromEntries(
  UNITS.flatMap((u) => u.words).map((word) => [word.id, word]),
);

export function getUnit(id: UnitId): Unit {
  const unit = UNITS.find((u) => u.id === id);
  if (!unit) throw new Error(`Unknown unit: ${id}`);
  return unit;
}

export function getCourseUnit(id: CourseUnitId): CourseUnit {
  const course = COURSE_UNITS.find((c) => c.id === id);
  if (!course) throw new Error(`Unknown course unit: ${id}`);
  return course;
}

export function courseIdForUnit(unitId: UnitId): CourseUnitId {
  for (const course of COURSE_UNITS) {
    if (course.levelIds.includes(unitId) || course.conversationId === unitId) {
      return course.id;
    }
  }
  return "me";
}

export function isConversationUnit(id: UnitId): boolean {
  return COURSE_UNITS.some((c) => c.conversationId === id);
}

export function playableUnits(): Unit[] {
  return UNITS.filter((u) => !isConversationUnit(u.id) && u.id !== "exam-prep");
}

export function previousUnitId(id: UnitId): UnitId | null {
  const i = UNIT_ORDER.indexOf(id);
  return i <= 0 ? null : UNIT_ORDER[i - 1];
}

export function nextUnitId(id: UnitId): UnitId | null {
  const i = UNIT_ORDER.indexOf(id);
  return i < 0 || i >= UNIT_ORDER.length - 1 ? null : UNIT_ORDER[i + 1];
}

export const BOY_NAMES: { en: string; he: string }[] = [
  { en: "Noam", he: "נועם" },
  { en: "Itai", he: "איתי" },
  { en: "Eitan", he: "איתן" },
  { en: "Yonatan", he: "יונתן" },
  { en: "Ariel", he: "אריאל" },
  { en: "Daniel", he: "דניאל" },
  { en: "David", he: "דוד" },
  { en: "Omri", he: "עומרי" },
  { en: "Liam", he: "ליאם" },
  { en: "Adam", he: "אדם" },
];
