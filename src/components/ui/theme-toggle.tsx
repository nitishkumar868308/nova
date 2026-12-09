
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import type { ThemeScope } from "@/contexts/theme-context";

interface ThemeToggleProps {
    scope: ThemeScope;
    className?: string;
}

export default function ThemeToggle({
    scope,
    className = "",
}: ThemeToggleProps) {
    const { isDark, toggleTheme } = useTheme(scope);

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            title={`Switch to ${isDark ? "light" : "dark"} theme`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nova-border)] bg-[var(--nova-surface)] text-[var(--nova-foreground)] transition-all hover:border-[var(--nova-primary)] hover:text-[var(--nova-primary)] ${className}`}
        >
            {isDark ? (
                <Sun size={19} />
            ) : (
                <Moon size={19} />
            )}
        </button>
    );
}
