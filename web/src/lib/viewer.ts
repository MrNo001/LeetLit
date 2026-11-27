import { cache } from "react";
import { getSessionUser, type User } from "./auth/session";

/** The person looking at a page. */
export interface Viewer {
  /** Null for a guest. */
  user: User | null;
}

/**
 * Resolves the current viewer on the server. Cached per request, so the
 * layout and the page share one session lookup.
 */
export const getViewer = cache(async (): Promise<Viewer> => ({ user: await getSessionUser() }));
