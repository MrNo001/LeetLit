/**
 * Where a learner's progress is kept.
 *
 * Guests use the browser-backed store; signed-in learners use the account
 * store, which calls /api/progress. ProgressProvider picks one from the
 * session. On sign-in, claimGuestProgress() moves anything the guest saved in
 * this browser into the account, so nothing is lost.
 */
export interface ProgressStore {
  /** Ids of the lessons the learner has completed. */
  list(): Promise<string[]>;
  setCompleted(lessonId: string, completed: boolean): Promise<void>;
}

const STORAGE_KEY = "leetlit:progress:v1";

function read(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function write(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Storage can be unavailable (private browsing, blocked site data); progress then lasts for this visit only.
  }
}

/** Guest progress, kept in this browser only. */
export const localProgressStore: ProgressStore = {
  async list() {
    return read();
  },
  async setCompleted(lessonId, completed) {
    const ids = new Set(read());
    if (completed) ids.add(lessonId);
    else ids.delete(lessonId);
    write([...ids]);
  },
};

async function saveToAccount(lessonIds: string[], completed: boolean) {
  const response = await fetch("/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ lessonIds, completed }),
  });
  if (!response.ok) throw new Error(`Saving progress failed (${response.status})`);
}

/** Progress saved to the signed-in learner's account. */
export const accountProgressStore: ProgressStore = {
  async list() {
    const response = await fetch("/api/progress", { cache: "no-store" });
    if (!response.ok) throw new Error(`Loading progress failed (${response.status})`);
    const { completed } = (await response.json()) as { completed: string[] };
    return completed;
  },
  async setCompleted(lessonId, completed) {
    await saveToAccount([lessonId], completed);
  },
};

/**
 * Adds the lessons a guest completed in this browser to the signed-in account,
 * then clears them here: from now on they belong to the account.
 */
export async function claimGuestProgress() {
  const ids = read();
  if (ids.length === 0) return;
  await saveToAccount(ids, true);
  write([]);
}
