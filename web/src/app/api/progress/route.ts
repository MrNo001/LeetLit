import { isLessonId } from "@/lib/curriculum";
import { listCompleted, setCompleted } from "@/lib/progress/server";
import { getViewer } from "@/lib/viewer";

// The signed-in learner's progress. Guests keep theirs in the browser instead
// (see src/lib/progress/store.ts), so every request here needs a session.

const MAX_LESSONS_PER_REQUEST = 1000;

const unauthorized = () => Response.json({ error: "Sign in to save progress to an account." }, { status: 401 });

/** → { completed: string[] } */
export async function GET() {
  const { user } = await getViewer();
  if (!user) return unauthorized();
  return Response.json({ completed: listCompleted(user.id) });
}

/**
 * { lessonIds: string[], completed: boolean } → { completed: string[] }
 * Unknown lesson ids are skipped, so stale guest progress can't add junk rows.
 */
export async function POST(request: Request) {
  const { user } = await getViewer();
  if (!user) return unauthorized();

  const body: unknown = await request.json().catch(() => null);
  const { lessonIds, completed } = (body ?? {}) as { lessonIds?: unknown; completed?: unknown };
  if (!Array.isArray(lessonIds) || lessonIds.length > MAX_LESSONS_PER_REQUEST || typeof completed !== "boolean") {
    return Response.json({ error: "Expected { lessonIds: string[], completed: boolean }." }, { status: 400 });
  }

  setCompleted(user.id, lessonIds.filter(isLessonId), completed);
  return Response.json({ completed: listCompleted(user.id) });
}
