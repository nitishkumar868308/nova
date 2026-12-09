
import type { ReactNode } from "react";
import { ThemeShell } from "@/contexts/theme-context";
import Navbar from "@/components/website/navbar";
import Footer from "@/components/website/footer";

export default function WebsiteLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeShell scope="website">
            <Navbar />
            <main>{children}</main>
            <Footer />
        </ThemeShell>
    );
}
