
import type { ReactNode } from "react";
import { ThemeShell } from "@/contexts/theme-context";

export default function AdminLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeShell scope="admin">
            {children}
        </ThemeShell>
    );
}
