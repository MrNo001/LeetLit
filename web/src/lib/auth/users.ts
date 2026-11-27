import "server-only";
import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "./password";
import type { User } from "./session";

/** Creates an account, or returns null if the username is taken in any letter case. */
export async function createUser(username: string, password: string): Promise<User | null> {
  const id = randomUUID();
  const passwordHash = await hashPassword(password);
  const { changes } = db()
    .prepare(
      `INSERT INTO users (id, username, password_hash, created_at) VALUES (?, ?, ?, ?)
       ON CONFLICT (username) DO NOTHING`,
    )
    .run(id, username, passwordHash, Date.now());
  return changes === 1 ? { id, username } : null;
}

/** The account these credentials belong to, or null. Usernames match in any letter case. */
export async function checkCredentials(username: string, password: string): Promise<User | null> {
  const row = db().prepare("SELECT id, username, password_hash FROM users WHERE username = ?").get(username);
  if (!row || !(await verifyPassword(password, String(row.password_hash)))) return null;
  return { id: String(row.id), username: String(row.username) };
}
