
"use client";

import { useThemeContext } from "@/contexts/theme-context";

export function useTheme(
    scope: "website" | "client" | "admin"
) {
    const { themes, setTheme } = useThemeContext();

    const theme = themes[scope];

    const toggleTheme = () => {
        setTheme(scope, theme === "dark" ? "light" : "dark");
    };

    return {
        theme,
        isDark: theme === "dark",
        setTheme: (value: "light" | "dark") => setTheme(scope, value),
        toggleTheme,
    };
}
