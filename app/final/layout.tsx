"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/final", label: "Home" },
  { href: "/final/calculator", label: "Calculator" },
  { href: "/final/editor", label: "Editor" },
  { href: "/final/quiz", label: "Quiz" },
];

function FinalNav() {
  const pathname = usePathname();
  return (
    <nav className="border-b border-zinc-200 px-6">
      <ul className="flex items-center gap-1 max-w-2xl mx-auto">
        <li className="mr-4">
          <span className="text-sm font-medium text-zinc-900">Final Project</span>
        </li>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={`block px-3 py-4 text-sm border-b-2 transition-colors ${
                pathname === href
                  ? "border-zinc-900 text-zinc-900"
                  : "border-transparent text-zinc-500 hover:text-zinc-900"
              }`}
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
