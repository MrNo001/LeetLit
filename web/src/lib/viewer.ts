import { cookies } from "next/headers";
import { cache } from "react";
import { getSessionUser, type User } from "./auth/session";
import { PLAN_PREVIEW_COOKIE, type Plan } from "./plan";

/** The person looking at a page. */
export interface Viewer {
  /** Null for a guest. */
  user: User | null;
  plan: Plan;
}

/**
 * Resolves the current viewer on the server. Pages that gate content call
 * this before rendering, so locked content is never sent to the browser.
 * Cached per request, so the layout and the page share one session lookup.
 *
 * Subscriptions are still to come: look up the user's plan here (for example
 * from a subscriptions table kept in sync by Stripe webhooks). Until then the
 * plan comes from a preview cookie; a real plan must never be taken from
 * anything the browser sends.
 */
export const getViewer = cache(async (): Promise<Viewer> => {
  const jar = await cookies();
  const plan: Plan = jar.get(PLAN_PREVIEW_COOKIE)?.value === "pro" ? "pro" : "free";
  return { user: await getSessionUser(), plan };
});
