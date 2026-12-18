import type { AvatarId, Progress, Store } from "../types";
import { createProgress, isProgressShape } from "./progress";

export const STORE_KEY = "grok-english-store-v1";
const LEGACY_KEY = "grok-english-progress-v1";

export function nameKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function emptyStore(): Store {
  return { version: 1, activeNameKey: null, profiles: {} };
}

function isStore(value: unknown): value is Store {
  if (!value || typeof value !== "object") return false;
  const s = value as Record<string, unknown>;
  return s.version === 1 && typeof s.profiles === "object" && s.profiles !== null;
}

function readRaw(): Store {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isStore(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  try {
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const parsed: unknown = JSON.parse(legacy);
      if (isProgressShape(parsed) && parsed.name.trim()) {
        const key = nameKey(parsed.name);
        const migrated: Store = {
          version: 1,
          activeNameKey: key,
          profiles: {
            [key]: {
              ...parsed,
              nameKey: key,
              avatarId: parsed.avatarId ?? "fox",
              color: parsed.color ?? "#ff7a45",
            },
          },
        };
        persist(migrated);
        localStorage.removeItem(LEGACY_KEY);
        return migrated;
      }
    }
  } catch {
    /* ignore */
  }
  return emptyStore();
}

function persist(store: Store): void {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

export function loadStore(): Store {
  return readRaw();
}

export function saveStore(store: Store): Store {
  persist(store);
  return store;
}

export function listProfiles(store: Store): Progress[] {
  return Object.values(store.profiles).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function getActive(store: Store): Progress | null {
  if (!store.activeNameKey) return null;
  return store.profiles[store.activeNameKey] ?? null;
}

export function selectPlayer(store: Store, key: string): Store {
  if (!store.profiles[key]) return store;
  const next: Store = { ...store, activeNameKey: key };
  persist(next);
  return next;
}

export function clearActive(store: Store): Store {
  const next: Store = { ...store, activeNameKey: null };
  persist(next);
  return next;
}

export function createPlayer(
  store: Store,
  name: string,
  avatarId: AvatarId,
  color: string,
): { store: Store; error?: "empty" | "taken" } {
  const trimmed = name.trim();
  if (!trimmed) return { store, error: "empty" };
  const key = nameKey(trimmed);
  if (store.profiles[key]) return { store, error: "taken" };
  const profile = createProgress(trimmed, key, avatarId, color);
  const next: Store = {
    ...store,
    activeNameKey: key,
    profiles: { ...store.profiles, [key]: profile },
  };
  persist(next);
  return { store: next };
}

export function savePlayer(store: Store, progress: Progress): Store {
  const next: Store = {
    ...store,
    activeNameKey: progress.nameKey,
    profiles: { ...store.profiles, [progress.nameKey]: progress },
  };
  persist(next);
  return next;
}

export function resetPlayer(store: Store, key: string): Store {
  const prev = store.profiles[key];
  if (!prev) return store;
  const fresh = createProgress(prev.name, prev.nameKey, prev.avatarId, prev.color);
  const next: Store = {
    ...store,
    profiles: { ...store.profiles, [key]: fresh },
  };
  persist(next);
  return next;
}

export function deletePlayer(store: Store, key: string): Store {
  const profiles = { ...store.profiles };
  delete profiles[key];
  const next: Store = {
    version: 1,
    activeNameKey: store.activeNameKey === key ? null : store.activeNameKey,
    profiles,
  };
  persist(next);
  return next;
}
