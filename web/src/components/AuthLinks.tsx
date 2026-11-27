"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

/** Sign in and sign up links for guests. Both bring the learner back to this page afterwards. */
export function AuthLinks() {
  const pathname = usePathname();
  const returnTo = ["/", "/signin", "/signup"].includes(pathname) ? "" : `?next=${encodeURIComponent(pathname)}`;
  return (
    <>
      <Link href={`/signin${returnTo}`} className={styles.accountButton}>
        Sign in
      </Link>
      <Link href={`/signup${returnTo}`} className={styles.signUp}>
        Sign up
      </Link>
    </>
  );
}
