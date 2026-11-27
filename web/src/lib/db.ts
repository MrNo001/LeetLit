import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/**
 * User data: accounts, sessions and lesson progress. Content stays in code;
 * these tables refer to lessons by id.
 *
 * The database is one SQLite file in LEETLIT_DATA_DIR (default: web/data/,
 * which git ignores). It is opened on first use, so pages that only serve
 * content to guests never touch it.
 */
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users (
    id            TEXT PRIMARY KEY,
    username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    created_at    INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id         TEXT PRIMARY KEY, -- SHA-256 of the cookie's token, never the token itself
    user_id    TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);

  CREATE TABLE IF NOT EXISTS lesson_progress (
    user_id      TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    lesson_id    TEXT NOT NULL,
    completed_at INTEGER NOT NULL,
    PRIMARY KEY (user_id, lesson_id)
  ) WITHOUT ROWID;
`;

// Kept on globalThis so hot reloads in development reuse one connection.
const holder = globalThis as typeof globalThis & { leetlitDb?: DatabaseSync };

export function db(): DatabaseSync {
  holder.leetlitDb ??= open();
  return holder.leetlitDb;
}

function open(): DatabaseSync {
  const dir = process.env.LEETLIT_DATA_DIR || path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  const database = new DatabaseSync(path.join(dir, "leetlit.db"));
  database.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  database.exec(SCHEMA);
  return database;
}

/** Runs `work` in a transaction, rolling back if it throws. */
export function transaction<T>(work: () => T): T {
  const database = db();
  database.exec("BEGIN");
  try {
    const result = work();
    database.exec("COMMIT");
    return result;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}
