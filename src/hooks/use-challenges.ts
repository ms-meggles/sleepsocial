import { useCallback, useEffect, useState } from "react";
import type { ProgressMap } from "@/lib/challenges";

const storageKey = (uid: string) => `sleepsocial:challenges:${uid}`;

function load(uid: string | undefined): ProgressMap {
  if (!uid) return {};
  try {
    const raw = localStorage.getItem(storageKey(uid));
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

/**
 * Challenge progress for one signed-in user, saved in this browser.
 * (It isn't synced between devices yet; that would need a database such as Firestore.)
 */
export function useChallengeProgress(uid: string | undefined) {
  const [progress, setProgress] = useState<ProgressMap>(() => load(uid));

  useEffect(() => {
    setProgress(load(uid));
  }, [uid]);

  const update = useCallback(
    (fn: (prev: ProgressMap) => ProgressMap) => {
      setProgress((prev) => {
        const next = fn(prev);
        if (uid && next !== prev) localStorage.setItem(storageKey(uid), JSON.stringify(next));
        return next;
      });
    },
    [uid],
  );

  return [progress, update] as const;
}
