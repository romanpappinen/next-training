"use client";

import { useTheme } from "@/app/contexts/ThemeContext";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="rounded-lg border px-4 py-2 font-medium transition hover:opacity-80"
        >
            Switch to {theme === "light" ? "dark" : "light"} theme
        </button>
    );
}