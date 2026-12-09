
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Menu,
    X,
    ArrowUpRight,
    Activity,
} from "lucide-react";
import ThemeToggle from "@/components/ui/theme-toggle";

const navigation = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Team", href: "/team" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-[var(--nova-border)] bg-[var(--nova-surface)]/95 backdrop-blur-xl">
            <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

                <Link
                    href="/"
                    className="flex items-center gap-2.5"
                    onClick={() => setMenuOpen(false)}
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#087F75] text-white">
                        <Activity size={25} strokeWidth={2.2} />
                    </div>

                    <div className="leading-tight">
                        <span className="block text-xl font-extrabold tracking-[0.12em] text-[var(--nova-foreground)]">
                            NOVA
                        </span>
                        <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--nova-muted)]">
                            Physiotherapy & Sports Centre
                        </span>
                    </div>
                </Link>

                <nav className="hidden items-center gap-7 lg:flex">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-[var(--nova-muted)] transition-colors hover:text-[var(--nova-primary)]"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 lg:flex">
                    <ThemeToggle scope="website" />

                    <Link
                        href="/appointment"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#087F75] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#075B57]"
                    >
                        Book Appointment
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                    <ThemeToggle scope="website" />

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nova-border)] text-[var(--nova-foreground)]"
                    >
                        {menuOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="border-t border-[var(--nova-border)] bg-[var(--nova-surface)] p-5 lg:hidden">
                    <nav className="flex flex-col gap-1">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm font-medium text-[var(--nova-foreground)] hover:bg-[var(--nova-background)] hover:text-[var(--nova-primary)]"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link
                            href="/appointment"
                            onClick={() => setMenuOpen(false)}
                            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#087F75] px-5 py-3 text-sm font-semibold text-white"
                        >
                            Book Appointment
                            <ArrowUpRight size={16} />
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
