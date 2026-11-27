import "server-only";
import { db, transaction } from "@/lib/db";

/** Ids of the lessons this user has completed, oldest first. */
export function listCompleted(userId: string): string[] {
  return db()
    .prepare("SELECT lesson_id FROM lesson_progress WHERE user_id = ? ORDER BY completed_at")
    .all(userId)
    .map((row) => String(row.lesson_id));
}

export function setCompleted(userId: string, lessonIds: readonly string[], completed: boolean) {
  const database = db();
  const statement = completed
    ? database.prepare(
        "INSERT INTO lesson_progress (user_id, lesson_id, completed_at) VALUES (?, ?, ?) ON CONFLICT DO NOTHING",
      )
    : database.prepare("DELETE FROM lesson_progress WHERE user_id = ? AND lesson_id = ?");
  const now = Date.now();
  transaction(() => {
    for (const lessonId of lessonIds) {
      if (completed) statement.run(userId, lessonId, now);
      else statement.run(userId, lessonId);
    }
  });
}
