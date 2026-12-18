import type { AvatarId } from "../types";

export const AVATARS: { id: AvatarId; label: string }[] = [
  { id: "fox", label: "Fox" },
  { id: "bear", label: "Bear" },
  { id: "cat", label: "Cat" },
  { id: "dino", label: "Dino" },
  { id: "star", label: "Star" },
  { id: "rocket", label: "Rocket" },
];

/** Soft pastels so icon paints (yellow fire, blue window, etc.) still read. */
export const COLORS: { id: string; hex: string; label: string }[] = [
  { id: "yellow", hex: "#fff1b8", label: "Yellow" },
  { id: "orange", hex: "#ffd9b8", label: "Orange" },
  { id: "red", hex: "#ffd0d0", label: "Red" },
  { id: "pink", hex: "#ffd6e8", label: "Pink" },
  { id: "purple", hex: "#e4d9ff", label: "Purple" },
  { id: "blue", hex: "#d4ebff", label: "Blue" },
  { id: "teal", hex: "#c9f3ee", label: "Teal" },
  { id: "green", hex: "#d4f5d8", label: "Green" },
];

const OLD_BG: Record<string, string> = {
  "#ffd43b": "#fff1b8",
  "#ffe066": "#fff1b8",
  "#ffd166": "#fff1b8",
  "#fff3b0": "#fff1b8",
  "#ff922b": "#ffd9b8",
  "#ff7a45": "#ffd9b8",
  "#e76f51": "#ffd9b8",
  "#c47a3a": "#ffd9b8",
  "#ff6b6b": "#ffd0d0",
  "#f783ac": "#ffd6e8",
  "#845ef7": "#e4d9ff",
  "#7b5ea7": "#e4d9ff",
  "#4da8da": "#d4ebff",
  "#2ec4b6": "#c9f3ee",
  "#51cf66": "#d4f5d8",
};

export function buddyBg(hex: string): string {
  return OLD_BG[hex.toLowerCase()] ?? hex;
}

export function avatarById(id: AvatarId) {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}

export function nextAvatar(used: AvatarId[]): (typeof AVATARS)[number] {
  const taken = new Set(used);
  return AVATARS.find((a) => !taken.has(a.id)) ?? AVATARS[used.length % AVATARS.length];
}
