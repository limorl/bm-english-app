import { EXAM_WORDS } from "../data/exam";

/**
 * Speech recognition for the exam-prep speaking mode (Web Speech API).
 * Safari / iPad use the webkit-prefixed constructor and need a user tap to start.
 */

export interface RecognitionAlternative {
  transcript: string;
  confidence: number;
}

export interface RecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  readonly [index: number]: RecognitionAlternative;
}

export interface RecognitionEvent {
  readonly resultIndex: number;
  readonly results: {
    readonly length: number;
    readonly [index: number]: RecognitionResult;
  };
}

export interface RecognitionErrorEvent {
  readonly error: string;
}

export interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type RecognitionCtor = new () => Recognition;

function getCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isRecognitionSupported(): boolean {
  return getCtor() !== null;
}

export function createRecognition(): Recognition | null {
  const Ctor = getCtor();
  if (!Ctor) return null;
  const rec = new Ctor();
  rec.lang = "en-US";
  rec.continuous = false;
  rec.interimResults = true;
  rec.maxAlternatives = 5;
  return rec;
}

/** All alternative transcripts in a recognition result. */
export function alternativesOf(result: RecognitionResult): string[] {
  const out: string[] = [];
  for (let i = 0; i < result.length; i += 1) {
    const alt = result[i];
    if (alt?.transcript) out.push(alt.transcript);
  }
  return out;
}

const DIGITS: Record<string, string> = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
  "10": "ten",
  "11": "eleven",
  "12": "twelve",
  "13": "thirteen",
  "14": "fourteen",
  "15": "fifteen",
  "16": "sixteen",
  "17": "seventeen",
  "18": "eighteen",
  "19": "nineteen",
  "20": "twenty",
  "100": "hundred",
};

/**
 * Common homophones and speech-to-text / accent confusions, keyed by the
 * normalized exam word or phrase. Kept away from other exam words where a mix-up
 * would hide a real mistake (e.g. "tree" is not accepted for "three").
 */
const ALIASES: Record<string, string[]> = {
  one: ["won", "wan"],
  two: ["to", "too", "tu", "tow"],
  three: ["free", "treeh", "sri"],
  four: ["for", "fore", "foor"],
  five: ["fife", "faiv"],
  six: ["sicks", "sikhs", "sics"],
  seven: ["sevan"],
  eight: ["ate", "ait", "eit"],
  nine: ["nein", "nain"],
  ten: ["tin", "then"],
  red: ["read", "redd", "rid"],
  blue: ["blew", "blu", "bloo"],
  sun: ["son", "sunn"],
  in: ["inn", "een"],
  on: ["own", "awn", "ohn"],
  up: ["upp"],
  boy: ["boi", "buoy"],
  girl: ["gurl", "guerl"],
  mom: ["mum", "mam", "maam"],
  dad: ["dud", "dadd", "ded"],
  coat: ["cote", "kot"],
  cold: ["called", "kold"],
  hat: ["hut", "hatt", "het"],
  dog: ["dock", "doug", "dogg"],
  cat: ["kat", "catt", "ket"],
  bed: ["bett", "bet"],
  book: ["buck", "buk"],
  door: ["dor", "adore", "dore"],
  car: ["kar", "carr"],
  bus: ["buss"],
  play: ["played", "plea", "plae"],
  run: ["ran", "ron", "renn"],
  jump: ["jumped", "jomp", "jamp"],
  walk: ["wok", "woke", "walked"],
  fall: ["fell", "faul"],
  hug: ["hag", "hugged", "hog"],
  pet: ["pett", "pat"],
  toy: ["toi", "toys"],
  ship: ["sheep", "sheap"],
  tree: ["tri"],
  ball: ["boll", "baal"],
  room: ["rum", "rome"],
  sick: ["seek", "sic", "thick"],
  sky: ["skye", "skai"],
  big: ["beg", "bigg"],
  small: ["smol"],
  happy: ["happi", "hapi"],
  sad: ["sadd", "sed"],
  cake: ["kake", "caik"],
  gift: ["gibt", "guift"],
  work: ["worked", "werk"],
  trip: ["tripp", "trap"],
  today: ["to day", "2day", "two day"],
  near: ["nir", "neer"],
  under: ["undar", "ander"],
  down: ["dawn", "daun"],
  water: ["vater", "watter", "wader"],
  white: ["wight", "whyte"],
  brown: ["braun"],
  green: ["grin", "greene"],
  pink: ["ping", "pinc"],
  purple: ["purpel", "perpel"],
  yellow: ["yello", "yelo"],
  orange: ["orenge", "orang"],
  black: ["blak", "bleck"],
  chair: ["cher", "chare"],
  floor: ["flor", "flour", "flaw"],
  roof: ["ruf"],
  house: ["haus", "hows"],
  window: ["windo", "vindo"],
  train: ["trane", "trein"],
  truck: ["trak", "truk"],
  frog: ["frock", "frag"],
  clown: ["cloun", "klaun"],
  flower: ["flour", "flauer"],
  flowerpot: ["flower pot", "flower pots", "flowerpot"],
  balloon: ["baloon", "ballon", "balloons"],
  pillow: ["pillo", "pilow"],
  poster: ["posters", "posta"],
  candle: ["candles", "candel"],
  scarf: ["scarves", "scarff", "skarf"],
  gloves: ["glove", "glovs"],
  legs: ["leg", "lags", "leggs"],
  outside: ["out side", "outsight"],
  silly: ["silli", "sily"],
  quiet: ["kwaiet", "quiett"],
  listen: ["listens", "lisen", "listening"],
  think: ["sink", "tink", "thinks", "thing"],
  leave: ["leaf", "live", "leaves"],
  swim: ["swimming", "svim", "swimm"],
  beautiful: ["beautifull", "byootiful", "butiful"],
  world: ["whirled", "wurld"],
  angry: ["angri", "angree"],
  afraid: ["a fraid", "afraide"],
  surprised: ["surprise", "surprized"],
  birthday: ["birth day", "birthdays"],
  family: ["famili", "famely"],
  father: ["fader", "fazzer"],
  mother: ["moder", "mazzer", "muther"],
  sister: ["sisters", "sista"],
  brother: ["brothers", "broder", "brather"],
  baby: ["babies", "babi"],
  grandfather: ["grand father", "grandpa", "granddad"],
  grandmother: ["grand mother", "grandma", "granny"],
  telephone: ["telephon", "phone", "telefom"],
  airplane: ["aeroplane", "air plane", "plane"],
  bicycle: ["bike", "bisycle", "bycicle"],
  bathroom: ["bath room"],
  bedroom: ["bed room"],
  kitchen: ["kichen", "kichin"],
  "laundry room": ["laundry", "laundery room", "londry room"],
  "living room": ["livingroom"],
  "washing machine": ["washing machines", "washing masheen"],
  "jump rope": ["jumprope", "jump rop", "jumping rope"],
  "far away": ["faraway", "far a way", "far way"],
  "stand up": ["stand", "standup", "stand-up"],
  "sit down": ["sit", "sitdown", "sit-down"],
  "look at": ["look", "lookit", "look att"],
  "point to": ["point", "point two", "point too", "point at"],
  noisy: ["noizy", "noisi"],
  park: ["parc"],
  picnic: ["picnic", "picnik", "piknik"],
};

const ARTICLES = new Set(["a", "an", "the", "it's", "its", "this", "is"]);

export function normalizeSpeech(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => DIGITS[tok] ?? tok)
    .join(" ")
    .trim();
}

function stripArticles(phrase: string): string {
  const toks = phrase.split(" ").filter(Boolean);
  while (toks.length > 1 && ARTICLES.has(toks[0])) toks.shift();
  return toks.join(" ");
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[b.length];
}

function fuzzyLimit(target: string): number {
  const len = target.replace(/\s/g, "").length;
  if (len >= 7) return 2;
  if (len >= 4) return 1;
  return 0;
}

function acceptedForms(target: string): string[] {
  const t = normalizeSpeech(target);
  const forms = new Set<string>([t, t.replace(/\s/g, "")]);
  for (const alias of ALIASES[t] ?? []) {
    const a = normalizeSpeech(alias);
    if (!a) continue;
    forms.add(a);
    forms.add(a.replace(/\s/g, ""));
  }
  return [...forms];
}

/** Other exam words/phrases, so saying a different exam word is never accepted. */
let otherExamForms: Set<string> | null = null;
function examForms(): Set<string> {
  if (!otherExamForms) {
    otherExamForms = new Set<string>();
    for (const w of EXAM_WORDS) {
      for (const t of [w.en, w.speak]) {
        const n = normalizeSpeech(t);
        otherExamForms.add(n);
        otherExamForms.add(n.replace(/\s/g, ""));
      }
    }
  }
  return otherExamForms;
}

/** Candidate phrases pulled from one transcript: whole text, words, and windows. */
function candidatesOf(transcript: string, windowSize: number): string[] {
  const norm = stripArticles(normalizeSpeech(transcript));
  if (!norm) return [];
  const toks = norm.split(" ");
  const out = new Set<string>([norm, norm.replace(/\s/g, "")]);
  // Single words of a longer sentence ("I see a dog") count for one-word targets.
  if (windowSize === 1) for (const tok of toks) out.add(tok);
  const maxWin = Math.max(windowSize, 1) + 1;
  for (let size = 2; size <= Math.min(maxWin, toks.length); size += 1) {
    for (let i = 0; i + size <= toks.length; i += 1) {
      const slice = toks.slice(i, i + size);
      out.add(slice.join(" "));
      out.add(slice.join(""));
    }
  }
  return [...out];
}

/**
 * True when any recognition alternative plausibly says the target word/phrase.
 * Forgiving for a young Hebrew speaker, but short words need an exact or alias match,
 * and a transcript that is exactly a different exam word is never accepted.
 */
export function matchesSpoken(transcripts: string[], target: string): boolean {
  const forms = acceptedForms(target);
  const formSet = new Set(forms);
  const tNorm = normalizeSpeech(target);
  const windowSize = tNorm.split(" ").length;
  const others = examForms();
  for (const transcript of transcripts) {
    const wholeNorm = stripArticles(normalizeSpeech(transcript));
    const wholeIsOtherExamWord =
      (others.has(wholeNorm) || others.has(wholeNorm.replace(/\s/g, ""))) &&
      !formSet.has(wholeNorm) &&
      !formSet.has(wholeNorm.replace(/\s/g, ""));
    if (wholeIsOtherExamWord) continue;
    for (const cand of candidatesOf(transcript, windowSize)) {
      for (const form of forms) {
        if (cand === form) return true;
        const limit = fuzzyLimit(form);
        if (limit > 0 && Math.abs(cand.length - form.length) <= limit) {
          if (levenshtein(cand, form) <= limit) return true;
        }
      }
    }
  }
  return false;
}
