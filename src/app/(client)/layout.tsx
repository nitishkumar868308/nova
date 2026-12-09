
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeShell } from "@/contexts/theme-context";
import { useTheme } from "@/hooks/use-theme";

function ClientThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, setTheme } = useTheme("client");
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const savedTheme = localStorage.getItem("nova_client_theme");

    if (!savedTheme) {
      setTheme("dark");
    }
  }, [setTheme]);

  useEffect(() => {
    if (pathname.startsWith("/portal/dashboard")) {
      document.documentElement.style.colorScheme = theme;
    }
  }, [pathname, theme]);

  return (
    <ThemeShell scope="client">
      {mounted ? children : (
        <div className="min-h-screen bg-[#071b19]" />
      )}
    </ThemeShell>
  );
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClientThemeWrapper>{children}</ClientThemeWrapper>;
}
