"use server";

import { redirect } from "next/navigation";
import { passwordProblem, safeNextPath, usernameProblem, type AuthFormState } from "./rules";
import { endSession, startSession } from "./session";
import { checkCredentials, createUser } from "./users";

function readForm(formData: FormData) {
  const text = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  return { username: text("username").trim(), password: text("password"), next: safeNextPath(text("next")) };
}

export async function signUp(_previous: AuthFormState | undefined, formData: FormData): Promise<AuthFormState> {
  const { username, password, next } = readForm(formData);
  const problem = usernameProblem(username) ?? passwordProblem(password);
  if (problem) return { error: problem, username };

  const user = await createUser(username, password);
  if (!user) return { error: `The username "${username}" is taken.`, username };

  await startSession(user.id);
  redirect(next);
}

export async function signIn(_previous: AuthFormState | undefined, formData: FormData): Promise<AuthFormState> {
  const { username, password, next } = readForm(formData);
  const user = username && password ? await checkCredentials(username, password) : null;
  if (!user) return { error: "That username and password don't match an account.", username };

  await startSession(user.id);
  redirect(next);
}

export async function signOut() {
  await endSession();
}
