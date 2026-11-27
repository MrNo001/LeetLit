import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/components/ProgressProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { getViewer } from "@/lib/viewer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "LeetLit", template: "%s · LeetLit" },
  description:
    "Roadmaps for philosophy, literature and art. Every lesson pairs a short introduction with the primary reading and a part-by-part breakdown.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Reading the session makes every page render per request, so the header and progress always match who is signed in.
  const { user } = await getViewer();
  return (
    <html lang="en">
      <body>
        <ProgressProvider userId={user?.id ?? null}>
          <SiteHeader username={user?.username ?? null} />
          <main className="main">{children}</main>
        </ProgressProvider>
      </body>
    </html>
  );
}
