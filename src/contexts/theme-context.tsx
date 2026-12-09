
"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";

export type Theme = "light" | "dark";
export type ThemeScope = "website" | "client" | "admin";

type ThemeState = Record<ThemeScope, Theme>;

interface ThemeContextType {
    themes: ThemeState;
    getTheme: (scope: ThemeScope) => Theme;
    setTheme: (scope: ThemeScope, theme: Theme) => void;
    toggleTheme: (scope: ThemeScope) => void;
}

const DEFAULT_THEMES: ThemeState = {
    website: "dark",
    client: "dark",
    admin: "dark",
};

const STORAGE_KEYS: Record<ThemeScope, string> = {
    website: "nova_website_theme",
    client: "nova_client_theme",
    admin: "nova_admin_theme",
};

const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined
);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [themes, setThemes] = useState<ThemeState>(DEFAULT_THEMES);

    useEffect(() => {
        const readTheme = (key: string, fallback: Theme): Theme => {
            const saved = getStorageItem<Theme>(key, fallback);
            return saved === "light" || saved === "dark" ? saved : fallback;
        };

        setThemes({
            website: readTheme(STORAGE_KEYS.website, DEFAULT_THEMES.website),
            client: readTheme(STORAGE_KEYS.client, DEFAULT_THEMES.client),
            admin: readTheme(STORAGE_KEYS.admin, DEFAULT_THEMES.admin),
        });
    }, []);

    const setTheme = useCallback(
        (scope: ThemeScope, theme: Theme) => {
            setThemes((previous) => ({
                ...previous,
                [scope]: theme,
            }));

            setStorageItem(STORAGE_KEYS[scope], theme);
        },
        []
    );

    const getTheme = useCallback(
        (scope: ThemeScope) => themes[scope],
        [themes]
    );

    const toggleTheme = useCallback(
        (scope: ThemeScope) => {
            setTheme(
                scope,
                themes[scope] === "dark" ? "light" : "dark"
            );
        },
        [themes, setTheme]
    );

    return (
        <ThemeContext.Provider
            value={{ themes, getTheme, setTheme, toggleTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useThemeContext() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useThemeContext must be used inside ThemeProvider");
    }

    return context;
}

export function ThemeShell({
    scope,
    children,
}: {
    scope: ThemeScope;
    children: ReactNode;
}) {
    const { getTheme } = useThemeContext();
    const theme = getTheme(scope);

    return (
        <div
            data-theme={theme}
            data-theme-scope={scope}
            className={`theme-root min-h-screen ${theme === "dark" ? "dark" : ""}`}
        >
            {children}
        </div>
    );
}
