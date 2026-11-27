"use client";

import Link from "next/link";
import { useActionState, useId } from "react";
import { PASSWORD_MAX, PASSWORD_MIN, USERNAME_MAX, USERNAME_MIN, type AuthFormState } from "@/lib/auth/rules";
import styles from "./Auth.module.css";

const COPY = {
  signup: {
    title: "Create your account",
    lede: "Save your progress to an account so it follows you to any device. Lessons you've completed in this browser come with you.",
    submit: "Create account",
    pending: "Creating account…",
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
    switchPath: "/signin",
  },
  signin: {
    title: "Sign in",
    lede: "Pick up where you left off.",
    submit: "Sign in",
    pending: "Signing in…",
    switchPrompt: "New to LeetLit?",
    switchLabel: "Create an account",
    switchPath: "/signup",
  },
} as const;

type AuthAction = (state: AuthFormState | undefined, formData: FormData) => Promise<AuthFormState>;

export function AuthForm({ mode, action, next }: { mode: "signin" | "signup"; action: AuthAction; next: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const id = useId();
  const copy = COPY[mode];
  const signingUp = mode === "signup";
  const switchHref = next === "/" ? copy.switchPath : `${copy.switchPath}?next=${encodeURIComponent(next)}`;

  return (
    <div className={styles.page}>
      <form action={formAction} className={styles.card}>
        <div>
          <h1 className={styles.title}>{copy.title}</h1>
          <p className={styles.lede}>{copy.lede}</p>
        </div>

        <input type="hidden" name="next" value={next} />

        <div className={styles.field}>
          <label htmlFor={`${id}-username`}>Username</label>
          <input
            id={`${id}-username`}
            name="username"
            className={styles.input}
            defaultValue={state?.username}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
            minLength={signingUp ? USERNAME_MIN : undefined}
            maxLength={USERNAME_MAX}
            aria-describedby={signingUp ? `${id}-username-hint` : undefined}
          />
          {signingUp && (
            <p id={`${id}-username-hint`} className={styles.hint}>
              {USERNAME_MIN} to {USERNAME_MAX} characters: letters, numbers, underscores and hyphens.
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${id}-password`}>Password</label>
          <input
            id={`${id}-password`}
            name="password"
            type="password"
            className={styles.input}
            autoComplete={signingUp ? "new-password" : "current-password"}
            required
            minLength={signingUp ? PASSWORD_MIN : undefined}
            maxLength={PASSWORD_MAX}
            aria-describedby={signingUp ? `${id}-password-hint` : undefined}
          />
          {signingUp && (
            <p id={`${id}-password-hint`} className={styles.hint}>
              At least {PASSWORD_MIN} characters.
            </p>
          )}
        </div>

        {state?.error && (
          <p className={styles.error} role="alert">
            {state.error}
          </p>
        )}

        <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={pending}>
          {pending ? copy.pending : copy.submit}
        </button>

        <p className={styles.switch}>
          {copy.switchPrompt} <Link href={switchHref}>{copy.switchLabel}</Link>
        </p>
      </form>
    </div>
  );
}
