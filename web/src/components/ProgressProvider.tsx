"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { accountProgressStore, claimGuestProgress, localProgressStore } from "@/lib/progress/store";

interface ProgressContextValue {
  /** False until saved progress has loaded in the browser. */
  ready: boolean;
  isComplete(lessonId: string): boolean;
  setComplete(lessonId: string, completed: boolean): void;
  countComplete(lessonIds: readonly string[]): number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children, userId }: { children: ReactNode; userId: string | null }) {
  // Guests keep progress in this browser; signed-in learners keep it in their account.
  const store = userId ? accountProgressStore : localProgressStore;
  const [completed, setCompleted] = useState<ReadonlySet<string>>(() => new Set());
  const [ready, setReady] = useState(false);

  // Reloads whenever the learner signs in or out.
  useEffect(() => {
    let cancelled = false;
    setReady(false);
    (async () => {
      if (userId) await claimGuestProgress();
      const ids = await store.list();
      if (cancelled) return;
      setCompleted(new Set(ids));
      setReady(true);
    })().catch((error: unknown) => console.error("Couldn't load progress", error));
    return () => {
      cancelled = true;
    };
  }, [store, userId]);

  const setComplete = useCallback(
    (lessonId: string, done: boolean) => {
      const apply = (value: boolean) =>
        setCompleted((previous) => {
          const next = new Set(previous);
          if (value) next.add(lessonId);
          else next.delete(lessonId);
          return next;
        });
      apply(done);
      store.setCompleted(lessonId, done).catch((error: unknown) => {
        console.error("Couldn't save progress", error);
        apply(!done); // undo, so the page doesn't show progress that wasn't saved
      });
    },
    [store],
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      ready,
      isComplete: (lessonId) => completed.has(lessonId),
      setComplete,
      countComplete: (lessonIds) => lessonIds.filter((id) => completed.has(id)).length,
    }),
    [completed, ready, setComplete],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used inside <ProgressProvider>");
  return context;
}
