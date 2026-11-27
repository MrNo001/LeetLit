import Link from "next/link";
import { tracks } from "@/content/tracks";
import { signOut } from "@/lib/auth/actions";
import { AuthLinks } from "./AuthLinks";
import { PlanPreview } from "./PlanPreview";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ username }: { username: string | null }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            Λ
          </span>
          LeetLit
        </Link>
        <nav className={styles.nav} aria-label="Main">
          <Link href="/">Roadmaps</Link>
          {tracks.map((track) => (
            <Link key={track.id} href={`/tracks/${track.id}`} className={styles.trackLink}>
              {track.title}
            </Link>
          ))}
        </nav>
        <div className={styles.account}>
          <PlanPreview />
          {username ? (
            <>
              <span className={styles.username} title={`Signed in as ${username}`}>
                {username}
              </span>
              <form action={signOut}>
                <button type="submit" className={styles.accountButton}>
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <AuthLinks />
          )}
        </div>
      </div>
    </header>
  );
}
