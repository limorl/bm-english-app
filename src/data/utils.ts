import type { Word } from "../types";

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

export function pickN<T>(items: T[], n: number): T[] {
  return shuffle(items).slice(0, Math.min(n, items.length));
}

export function choicesFor(correct: Word, pool: Word[], n = 4): Word[] {
  const others = pool.filter((w) => w.id !== correct.id);
  return shuffle([correct, ...pickN(others, n - 1)]);
}

export function percent(n: number): string {
  return `${Math.round(n * 100)}%`;
}
