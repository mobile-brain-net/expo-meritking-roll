import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import { clearRollName } from "./clearRollName";
import { markRollPresent } from "./markRollPresent";
import { ROLL_NAMES, ROLL_NAME_IDS } from "./rollNames";

const STORAGE_KEY = "meritking.roll.present.v1";

const SEEDED_PRESENT = [ROLL_NAMES[0].id];

async function loadPresentIds(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (raw == null) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(SEEDED_PRESENT));
    return [...SEEDED_PRESENT];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...SEEDED_PRESENT];
    }
    const known = new Set(ROLL_NAME_IDS);
    return parsed.filter((id): id is string => typeof id === "string" && known.has(id));
  } catch {
    return [...SEEDED_PRESENT];
  }
}

type RollNameValue = {
  ready: boolean;
  names: typeof ROLL_NAMES;
  presentIds: string[];
  markPresent: () => void;
  clearLast: () => void;
};

const RollNameContext = createContext<RollNameValue | null>(null);

function useRollNameState(): RollNameValue {
  const [presentIds, setPresentIds] = useState<string[]>([...SEEDED_PRESENT]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    loadPresentIds().then((ids) => {
      if (!live) {
        return;
      }
      setPresentIds(ids);
      setReady(true);
    });
    return () => {
      live = false;
    };
  }, []);

  const markPresent = useCallback(() => {
    if (!ready) {
      return;
    }
    setPresentIds((current) => {
      const next = markRollPresent(current, ROLL_NAME_IDS);
      void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, [ready]);

  const clearLast = useCallback(() => {
    if (!ready) {
      return;
    }
    setPresentIds((current) => {
      const next = clearRollName(current);
      void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, [ready]);

  return {
    ready,
    names: ROLL_NAMES,
    presentIds,
    markPresent,
    clearLast,
  };
}

export function RollNameProvider({ children }: { children: ReactNode }) {
  const value = useRollNameState();
  return <RollNameContext.Provider value={value}>{children}</RollNameContext.Provider>;
}

export function useRollName(): RollNameValue {
  const value = useContext(RollNameContext);
  if (!value) {
    throw new Error("useRollName needs RollNameProvider");
  }
  return value;
}
