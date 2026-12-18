import { useEffect, useMemo, useState } from "react";
import type { Route, Store } from "./types";
import {
  clearActive,
  createPlayer,
  deletePlayer,
  getActive,
  listProfiles,
  loadStore,
  resetPlayer,
  savePlayer,
  selectPlayer,
} from "./storage/store";
import { touchSession } from "./storage/progress";
import { courseIdForUnit, isConversationUnit } from "./data/curriculum";
import { warmSpeech } from "./audio/speech";
import { PlayerSelect, CreatePlayer, EditLook } from "./screens/Players";
import { Home } from "./screens/Home";
import { UnitHub } from "./screens/UnitHub";
import { Play } from "./screens/Play";
import { Chat } from "./screens/Chat";
import { Games } from "./screens/Games";
import { ExamPrep } from "./screens/ExamPrep";
import { Parent } from "./screens/Parent";

export default function App() {
  const [store, setStore] = useState<Store>(() => loadStore());
  const [route, setRoute] = useState<Route>({ id: "players" });

  useEffect(() => {
    warmSpeech();
  }, []);

  const profiles = useMemo(() => listProfiles(store), [store]);
  const active = getActive(store);

  function goHomeFor(key: string) {
    const selected = selectPlayer(store, key);
    const player = selected.profiles[key];
    if (!player) return;
    const touched = touchSession(player);
    setStore(savePlayer(selected, touched));
    setRoute({ id: "home" });
  }

  if (route.id === "players") {
    return (
      <PlayerSelect
        profiles={profiles}
        onSelect={goHomeFor}
        onNew={() => setRoute({ id: "create" })}
      />
    );
  }

  if (route.id === "create") {
    return (
      <CreatePlayer
        takenKeys={Object.keys(store.profiles)}
        usedAvatars={profiles.map((p) => p.avatarId)}
        onCancel={() => setRoute({ id: "players" })}
        onCreate={(name, avatarId, color) => {
          const result = createPlayer(store, name, avatarId, color);
          if (result.error) return result.error;
          setStore(result.store);
          setRoute({ id: "home" });
          return "ok";
        }}
      />
    );
  }

  if (!active) {
    return (
      <PlayerSelect
        profiles={profiles}
        onSelect={goHomeFor}
        onNew={() => setRoute({ id: "create" })}
      />
    );
  }

  if (route.id === "home") {
    return (
      <Home
        progress={active}
        onOpenCourse={(courseId) => setRoute({ id: "unit", courseId })}
        onExam={() => setRoute({ id: "exam" })}
        onContinue={() => {
          const last = active.lastActivity;
          const unitId = last?.unitId ?? active.currentUnitId;
          const courseId = last?.courseId ?? courseIdForUnit(unitId);
          if (last?.phase === "chat" || isConversationUnit(unitId)) {
            setStore(
              savePlayer(store, {
                ...active,
                currentUnitId: unitId,
                lastActivity: { unitId, phase: "chat", courseId },
              }),
            );
            setRoute({ id: "chat", courseId });
            return;
          }
          setStore(
            savePlayer(store, {
              ...active,
              currentUnitId: unitId,
              lastActivity: { unitId, phase: last?.phase ?? "teach", courseId },
            }),
          );
          setRoute({ id: "play", unitId, courseId });
        }}
        onGame={(kind) => setRoute({ id: "game", kind })}
        onSwitch={() => {
          setStore(clearActive(store));
          setRoute({ id: "players" });
        }}
        onParent={() => setRoute({ id: "parent" })}
        onEditLook={() => setRoute({ id: "look" })}
      />
    );
  }

  if (route.id === "look") {
    return (
      <EditLook
        name={active.name}
        avatarId={active.avatarId}
        color={active.color}
        onCancel={() => setRoute({ id: "home" })}
        onSave={(avatarId, color) => {
          setStore(savePlayer(store, { ...active, avatarId, color }));
          setRoute({ id: "home" });
        }}
      />
    );
  }

  if (route.id === "unit") {
    return (
      <UnitHub
        courseId={route.courseId}
        progress={active}
        onBack={() => setRoute({ id: "home" })}
        onPlay={(unitId) => {
          setStore(
            savePlayer(store, {
              ...active,
              currentUnitId: unitId,
              lastActivity: { unitId, phase: "teach", courseId: route.courseId },
            }),
          );
          setRoute({ id: "play", unitId, courseId: route.courseId });
        }}
        onChat={() => {
          const chatId = "home-chat" as const;
          setStore(
            savePlayer(store, {
              ...active,
              currentUnitId: chatId,
              lastActivity: { unitId: chatId, phase: "chat", courseId: route.courseId },
            }),
          );
          setRoute({ id: "chat", courseId: route.courseId });
        }}
      />
    );
  }

  if (route.id === "play") {
    return (
      <Play
        unitId={route.unitId}
        progress={active}
        onUpdate={(p) => setStore(savePlayer(store, p))}
        onHome={() => setRoute({ id: "unit", courseId: route.courseId })}
      />
    );
  }

  if (route.id === "chat") {
    return (
      <Chat
        courseId={route.courseId}
        progress={active}
        onUpdate={(p) => setStore(savePlayer(store, p))}
        onHome={() => setRoute({ id: "unit", courseId: route.courseId })}
      />
    );
  }

  if (route.id === "exam") {
    return (
      <ExamPrep
        progress={active}
        onUpdate={(p) => setStore(savePlayer(store, p))}
        onHome={() => setRoute({ id: "home" })}
      />
    );
  }

  if (route.id === "game") {
    return (
      <Games
        kind={route.kind}
        progress={active}
        onUpdate={(p) => setStore(savePlayer(store, p))}
        onHome={() => setRoute({ id: "home" })}
      />
    );
  }

  return (
    <Parent
      progress={active}
      onBack={() => setRoute({ id: "home" })}
      onReset={() => {
        const next = resetPlayer(store, active.nameKey);
        setStore(next);
        setRoute({ id: "home" });
      }}
      onDelete={() => {
        const next = deletePlayer(store, active.nameKey);
        setStore(next);
        setRoute({ id: "players" });
      }}
    />
  );
}
