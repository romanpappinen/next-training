"use client";

import Link from "next/link";
import { useTheme } from "@/app/contexts/ThemeContext";

export default function Navigation() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <nav
            style={{
                backgroundColor: isDark ? "#000000" : "#ffffff",
                color: isDark ? "#ffffff" : "#000000",
                borderBottom: `1px solid ${isDark ? "#ffffff" : "#000000"}`,
            }}
            className="w-full px-8 py-4"
        >
            <ul className="flex items-center gap-6 text-sm font-medium">
                <li>
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                </li>

                <li>
                    <Link href="/about" className="hover:underline">
                        About
                    </Link>
                </li>

                <li>
                    <Link href="/blog/post" className="hover:underline">
                        Blog Post
                    </Link>
                </li>

                <li className="ml-auto">
                    <button
                        onClick={toggleTheme}
                        style={{
                            backgroundColor: isDark ? "#ffffff" : "#000000",
                            color: isDark ? "#000000" : "#ffffff",
                            border: `1px solid ${isDark ? "#ffffff" : "#000000"}`,
                        }}
                        className="rounded-lg px-4 py-2 font-medium"
                    >
                        {isDark ? "Light mode" : "Dark mode"}
                    </button>
                </li>
            </ul>
        </nav>
    );
}