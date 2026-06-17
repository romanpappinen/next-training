"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./final.module.css";

const links = [
  { href: "/final", label: "Home" },
  { href: "/final/calculator", label: "Calculator" },
  { href: "/final/editor", label: "Editor" },
  { href: "/final/quiz", label: "Quiz" },
];

function FinalNav() {
  const pathname = usePathname();
  return (
      <nav className={styles.nav}>
        <ul className={styles.navInner}>
          <li>
            <span className={styles.navBrand}>Final Project</span>
          </li>
          {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                    href={href}
                    className={`${styles.navLink} ${pathname === href ? styles.navLinkActive : ""}`}
                >
                  {label}
                </Link>
              </li>
          ))}
        </ul>
      </nav>
  );
}

export default function FinalLayout({ children }: { children: React.ReactNode }) {
  return (
      <>
        <FinalNav />
        {children}
      </>
  );
}