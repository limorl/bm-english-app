import type { Word } from "../types";

/**
 * Exam prep unit — every word from the English exam sheet.
 * Words that already exist in Units 1–2 keep their original id, so they share
 * the same Samantha clip, drawing and word stats. New words use the sheet word
 * as id (spaces -> "-").
 */
function e(id: string, en: string, he: string, speak = en): Word {
  return { id, en, he, speak, unitId: "exam-prep" };
}

export interface ExamPart {
  id: string;
  emoji: string;
  titleHe: string;
  words: Word[];
}

export const EXAM_PARTS: ExamPart[] = [
  {
    id: "family",
    emoji: "👨‍👩‍👧",
    titleHe: "משפחה ובגדים",
    words: [
      e("exam-boy", "boy", "בן / ילד"),
      e("exam-girl", "girl", "בת / ילדה"),
      e("family", "family", "משפחה"),
      e("exam-father", "father", "אבא"),
      e("exam-mother", "mother", "אמא"),
      e("sister", "sister", "אחות"),
      e("brother", "brother", "אח"),
      e("baby", "baby", "תינוק"),
      e("mom", "mom", "אמא"),
      e("dad", "dad", "אבא"),
      e("exam-grandfather", "grandfather", "סבא"),
      e("exam-grandmother", "grandmother", "סבתא"),
      e("coat", "coat", "מעיל"),
      e("exam-cold", "cold", "קר"),
      e("exam-gloves", "gloves", "כפפות"),
      e("exam-outside", "outside", "בחוץ"),
      e("play", "play", "לשחק"),
      e("hat", "hat", "כובע"),
      e("exam-scarf", "scarf", "צעיף"),
    ],
  },
  {
    id: "numbers",
    emoji: "🔢",
    titleHe: "מספרים ועוד",
    words: [
      e("one", "one", "אחד"),
      e("two", "two", "שתיים"),
      e("three", "three", "שלוש"),
      e("four", "four", "ארבע"),
      e("five", "five", "חמש"),
      e("six", "six", "שש"),
      e("seven", "seven", "שבע"),
      e("eight", "eight", "שמונה"),
      e("nine", "nine", "תשע"),
      e("ten", "ten", "עשר"),
      e("exam-telephone", "telephone", "טלפון"),
      e("exam-today", "today", "היום"),
      e("exam-trip", "trip", "טיול / נסיעה"),
      e("exam-work", "work", "עבודה"),
      e("exam-far-away", "far away", "רחוק"),
      e("exam-noisy", "noisy", "מרעיש"),
      e("exam-sick", "sick", "חולה"),
    ],
  },
  {
    id: "colors",
    emoji: "🎨",
    titleHe: "צבעים, בית ותחבורה",
    words: [
      e("red", "red", "אדום"),
      e("blue", "blue", "כחול"),
      e("yellow", "yellow", "צהוב"),
      e("green", "green", "ירוק"),
      e("orange", "orange", "כתום"),
      e("black", "black", "שחור"),
      e("brown", "brown", "חום"),
      e("white", "white", "לבן"),
      e("pink", "pink", "ורוד"),
      e("purple", "purple", "סגול"),
      e("chair", "chair", "כיסא"),
      e("bed", "bed", "מיטה"),
      e("exam-book", "book", "ספר"),
      e("door", "door", "דלת"),
      e("exam-floor", "floor", "רצפה"),
      e("house", "house", "בית"),
      e("exam-roof", "roof", "גג"),
      e("window", "window", "חלון"),
      e("exam-airplane", "airplane", "מטוס"),
      e("exam-bus", "bus", "אוטובוס"),
      e("exam-car", "car", "מכונית"),
      e("exam-bicycle", "bicycle", "אופניים"),
      e("exam-ship", "ship", "אונייה"),
      e("exam-train", "train", "רכבת"),
    ],
  },
  {
    id: "feelings",
    emoji: "🎂",
    titleHe: "חיות, רגשות ויום הולדת",
    words: [
      e("dog", "dog", "כלב"),
      e("exam-hug", "hug", "לחבק"),
      e("exam-pet", "pet", "חיית מחמד"),
      e("sleep", "sleep", "לישון"),
      e("exam-toy", "toy", "צעצוע / משחק"),
      e("exam-afraid", "afraid", "מפחד / חושש"),
      e("exam-angry", "angry", "כועס"),
      e("exam-happy", "happy", "שמח"),
      e("exam-sad", "sad", "עצוב"),
      e("exam-surprised", "surprised", "מופתע"),
      e("exam-birthday", "birthday", "יום הולדת"),
      e("exam-cake", "cake", "עוגה"),
      e("exam-candle", "candle", "נר"),
      e("exam-gift", "gift", "מתנה"),
      e("exam-poster", "poster", "פוסטר"),
    ],
  },
  {
    id: "things",
    emoji: "🧸",
    titleHe: "דברים, מקומות וחדרים",
    words: [
      e("exam-up", "up", "למעלה"),
      e("exam-down", "down", "למטה"),
      e("exam-small", "small", "קטן"),
      e("exam-big", "big", "גדול"),
      e("exam-flower", "flower", "פרח"),
      e("exam-truck", "truck", "משאית"),
      e("exam-jump-rope", "jump rope", "חבל קפיצה"),
      e("exam-flowerpot", "flowerpot", "עציץ"),
      e("exam-clown", "clown", "ליצן"),
      e("exam-frog", "frog", "צפרדע"),
      e("exam-ball", "ball", "כדור"),
      e("exam-tree", "tree", "עץ"),
      e("water", "water", "מים"),
      e("exam-balloon", "balloon", "בלון"),
      e("exam-under", "under", "מתחת"),
      e("exam-in", "in", "בתוך"),
      e("exam-near", "near", "ליד"),
      e("exam-on", "on", "על"),
      e("room", "room", "חדר"),
      e("bathroom", "bathroom", "חדר אמבטיה"),
      e("bedroom", "bedroom", "חדר שינה"),
      e("kitchen", "kitchen", "מטבח"),
      e("exam-laundry-room", "laundry room", "חדר כביסה"),
      e("exam-living-room", "living room", "סלון"),
    ],
  },
  {
    id: "actions",
    emoji: "🏃",
    titleHe: "פעולות והוראות",
    words: [
      e("exam-washing-machine", "washing machine", "מכונת כביסה"),
      e("cat", "cat", "חתול"),
      e("exam-pillow", "pillow", "כרית"),
      e("exam-toaster", "toaster", "טוסטר / מצנם"),
      e("exam-silly", "silly", "טיפשי"),
      e("exam-park", "park", "פארק"),
      e("exam-picnic", "picnic", "פיקניק"),
      e("jump", "jump", "לקפוץ"),
      e("run", "run", "לרוץ"),
      e("exam-fall", "fall", "ליפול"),
      e("exam-think", "think", "לחשוב"),
      e("walk", "walk", "ללכת"),
      e("exam-leave", "leave", "לעזוב"),
      e("exam-swim", "swim", "לשחות"),
      e("exam-beautiful", "beautiful", "יפה"),
      e("exam-world", "world", "עולם"),
      e("exam-legs", "legs", "רגליים"),
      e("exam-sun", "sun", "שמש"),
      e("exam-sky", "sky", "שמיים"),
      e("exam-stand-up", "stand up", "עמוד / עמדי"),
      e("exam-sit-down", "sit down", "שב / שבי"),
      e("exam-listen", "listen", "להקשיב"),
      e("exam-quiet", "quiet", "שקט"),
      e("exam-look-at", "look at", "להסתכל על"),
      e("exam-point-to", "point to", "להצביע על"),
    ],
  },
];

/** All unique exam words (book and jump appear twice on the sheet). */
export const EXAM_WORDS: Word[] = (() => {
  const seen = new Set<string>();
  const out: Word[] = [];
  for (const part of EXAM_PARTS) {
    for (const word of part.words) {
      if (seen.has(word.id)) continue;
      seen.add(word.id);
      out.push(word);
    }
  }
  return out;
})();

export const EXAM_UNIT_ID = "exam-prep" as const;
