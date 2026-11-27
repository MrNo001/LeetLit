// Shared by the sign-up form (input limits) and the server (the checks that count).

export const USERNAME_MIN = 3;
export const USERNAME_MAX = 24;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 200;

/** What the sign-in and sign-up forms show after a failed attempt. */
export interface AuthFormState {
  error: string;
  /** Put back in the form, so a typo in the password doesn't clear the username too. */
  username: string;
}

export function usernameProblem(username: string): string | null {
  if (username.length < USERNAME_MIN || username.length > USERNAME_MAX) {
    return `Usernames are ${USERNAME_MIN} to ${USERNAME_MAX} characters long.`;
  }
  if (!/^[A-Za-z0-9_-]+$/.test(username)) return "Usernames can use letters, numbers, underscores and hyphens.";
  return null;
}

export function passwordProblem(password: string): string | null {
  if (password.length < PASSWORD_MIN) return `Use a password of at least ${PASSWORD_MIN} characters.`;
  if (password.length > PASSWORD_MAX) return `Use a password of at most ${PASSWORD_MAX} characters.`;
  return null;
}

/**
 * Where to send someone after they sign in: a path on this site, or the home page.
 * Anything that could point at another site ("//host", "/\host", whitespace) is refused,
 * and so are the sign-in pages themselves.
 */
export function safeNextPath(value: unknown): string {
  if (typeof value !== "string" || !/^\/(?!\/)[^\s\\]*$/.test(value)) return "/";
  if (/^\/(signin|signup)(?:[/?#]|$)/.test(value)) return "/";
  return value;
}
