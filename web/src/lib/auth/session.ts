import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const SESSION_COOKIE = "leetlit-session";
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;

export interface User {
  id: string;
  username: string;
}

// The cookie holds a random token; the database holds only its hash, so a copy
// of the database can't be used to sign in as anyone.
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** Signs the browser in as this user. Call from a Server Action or Route Handler. */
export async function startSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  const expiresAt = now + SESSION_MS;
  const database = db();
  database.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
  database.prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)").run(hashToken(token), userId, expiresAt);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
}

/** The signed-in user, or null for a guest or an expired session. */
export async function getSessionUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const row = db()
    .prepare(
      `SELECT users.id, users.username
         FROM sessions JOIN users ON users.id = sessions.user_id
        WHERE sessions.id = ? AND sessions.expires_at > ?`,
    )
    .get(hashToken(token), Date.now());
  return row ? { id: String(row.id), username: String(row.username) } : null;
}

/** Signs the browser out. Call from a Server Action or Route Handler. */
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) db().prepare("DELETE FROM sessions WHERE id = ?").run(hashToken(token));
  jar.delete(SESSION_COOKIE);
}
