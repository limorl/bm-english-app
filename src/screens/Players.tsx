import { useState } from "react";
import { BOY_NAMES } from "../data/curriculum";
import { AVATARS, COLORS } from "../data/avatars";
import { AvatarArt } from "../illustrations/AvatarArt";
import { totalStars } from "../storage/progress";
import type { AvatarId, Progress } from "../types";

export function PlayerSelect({
  profiles,
  onSelect,
  onNew,
}: {
  profiles: Progress[];
  onSelect: (key: string) => void;
  onNew: () => void;
}) {
  return (
    <div className="screen players-screen">
      <header className="hero">
        <p className="eyebrow">Grok English</p>
        <h1>Who is playing?</h1>
        <p className="he" lang="he" dir="rtl">
          מי משחק?
        </p>
      </header>
      <div className="player-grid">
        {profiles.map((p) => (
          <button
            key={p.nameKey}
            type="button"
            className="player-card"
            style={{ ["--card-accent" as string]: p.color }}
            onClick={() => onSelect(p.nameKey)}
          >
            <AvatarArt id={p.avatarId} color={p.color} size={88} />
            <span className="player-name">{p.name}</span>
            <span className="player-meta">
              Level {p.level} · {totalStars(p)}★
            </span>
          </button>
        ))}
        <button type="button" className="player-card new-player" onClick={onNew}>
          <span className="plus-bubble">+</span>
          <span className="player-name">New player</span>
          <span className="player-meta he" lang="he" dir="rtl">
            שחקן חדש
          </span>
        </button>
      </div>
    </div>
  );
}

export function BuddyPicker({
  avatarId,
  color,
  onAvatar,
  onColor,
}: {
  avatarId: AvatarId;
  color: string;
  onAvatar: (id: AvatarId) => void;
  onColor: (hex: string) => void;
}) {
  return (
    <div className="buddy-picker">
      <div className="buddy-preview">
        <AvatarArt id={avatarId} color={color} size={112} />
      </div>
      <p className="pick-label">Icon · דמות</p>
      <div className="avatar-row">
        {AVATARS.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`avatar-pick ${avatarId === a.id ? "on" : ""}`}
            onClick={() => onAvatar(a.id)}
            aria-label={a.label}
          >
            <AvatarArt id={a.id} color={color} size={56} />
          </button>
        ))}
      </div>
      <p className="pick-label">Background · רקע</p>
      <div className="color-row">
        {COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`color-pick ${color === c.hex ? "on" : ""}`}
            style={{ background: c.hex }}
            onClick={() => onColor(c.hex)}
            aria-label={c.label}
          />
        ))}
      </div>
    </div>
  );
}

export function CreatePlayer({
  takenKeys,
  onCancel,
  onCreate,
}: {
  takenKeys: string[];
  usedAvatars: AvatarId[];
  onCancel: () => void;
  onCreate: (name: string, avatarId: AvatarId, color: string) => "ok" | "empty" | "taken";
}) {
  const [name, setName] = useState("");
  const [avatarId, setAvatarId] = useState<AvatarId>("rocket");
  const [color, setColor] = useState(COLORS[0].hex);
  const [error, setError] = useState("");

  function submit() {
    const result = onCreate(name, avatarId, color);
    if (result === "empty") setError("Type your name · כתוב את השם");
    if (result === "taken") setError("That name is already playing. Tap their card!");
  }

  return (
    <div className="screen create-screen">
      <header className="hero">
        <h1>What’s your name?</h1>
        <p className="he" lang="he" dir="rtl">
          איך קוראים לך?
        </p>
      </header>
      <div className="name-chips">
        {BOY_NAMES.map((n) => (
          <button
            key={n.en}
            type="button"
            className={`chip ${name === n.en ? "on" : ""}`}
            onClick={() => {
              setName(n.en);
              setError("");
            }}
          >
            {n.en}
            <small>{n.he}</small>
          </button>
        ))}
      </div>
      <label className="field">
        <span>Or type it</span>
        <input
          type="text"
          inputMode="text"
          autoCapitalize="words"
          autoComplete="off"
          spellCheck={false}
          maxLength={18}
          placeholder="My name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
        />
      </label>
      <BuddyPicker
        avatarId={avatarId}
        color={color}
        onAvatar={setAvatarId}
        onColor={setColor}
      />
      {error ? <p className="error-msg">{error}</p> : null}
      {takenKeys.includes(name.trim().toLowerCase()) ? (
        <p className="hint-msg">This name already has a game. Choose another, or go back and tap their card.</p>
      ) : null}
      <div className="row-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>
          Back
        </button>
        <button type="button" className="btn primary" onClick={submit}>
          Let’s play!
        </button>
      </div>
    </div>
  );
}

export function EditLook({
  name,
  avatarId,
  color,
  onCancel,
  onSave,
}: {
  name: string;
  avatarId: AvatarId;
  color: string;
  onCancel: () => void;
  onSave: (avatarId: AvatarId, color: string) => void;
}) {
  const [id, setId] = useState(avatarId);
  const [bg, setBg] = useState(color);
  return (
    <div className="screen create-screen">
      <header className="hero">
        <h1>{name}’s buddy</h1>
        <p className="he" lang="he" dir="rtl">
          בחר דמות וצבע
        </p>
      </header>
      <BuddyPicker avatarId={id} color={bg} onAvatar={setId} onColor={setBg} />
      <div className="row-actions">
        <button type="button" className="btn ghost" onClick={onCancel}>
          Back
        </button>
        <button type="button" className="btn primary" onClick={() => onSave(id, bg)}>
          Save
        </button>
      </div>
    </div>
  );
}
