import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { signUp } from "@/lib/auth/actions";
import { safeNextPath } from "@/lib/auth/rules";
import { getViewer } from "@/lib/viewer";

export const metadata: Metadata = { title: "Create your account" };

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = safeNextPath((await searchParams).next);
  if ((await getViewer()).user) redirect(next);
  return <AuthForm mode="signup" action={signUp} next={next} />;
}
