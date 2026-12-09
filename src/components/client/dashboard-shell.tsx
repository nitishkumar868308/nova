
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Activity,
    ArrowLeft,
    CalendarDays,
    LayoutDashboard,
    LogOut,
    Menu,
    UserRound,
    X,
    HeartPulse,
    Bell
} from "lucide-react";
import { getClientSession, logoutClient } from "@/lib/client-auth";
import type { ClientSession } from "@/types/client";
import ThemeToggle from "@/components/ui/theme-toggle";

interface ClientDashboardShellProps {
    children: React.ReactNode;
}


const navigation = [
    {
        label: "Overview",
        href: "/portal/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "My Appointments",
        href: "/portal/dashboard/appointments",
        icon: CalendarDays,
    },
    {
        label: "My Profile",
        href: "/portal/dashboard/profile",
        icon: UserRound,
    },
    {
        label: "Exercise Guide",
        href: "/portal/dashboard/exercises",
        icon: HeartPulse,
    },
    {
        label: "Notifications",
        href: "/portal/dashboard/notifications",
        icon: Bell,
    },
];


export default function ClientDashboardShell({
    children,
}: ClientDashboardShellProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [session, setSession] = useState<ClientSession | null>(null);
    const [checking, setChecking] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const currentSession = getClientSession();

        if (!currentSession) {
            router.replace("/portal/login");
            return;
        }

        setSession(currentSession);
        setChecking(false);
    }, [router]);

    const handleLogout = () => {
        logoutClient();
        router.replace("/portal/login");
    };

    if (checking || !session) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0b2020]">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#294440] border-t-[#70ddc4]" />
            </div>
        );
    }

    const initials = session.fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    return (
        <div className="min-h-screen bg-[#f3f7f5] text-[#173331] dark:bg-[#091b1a] dark:text-white">
            {/* MOBILE HEADER */}
            <header className="sticky top-0 z-40 flex h-[70px] items-center justify-between border-b border-[#e0eae5] bg-white/95 px-5 backdrop-blur-xl dark:border-[#203c38] dark:bg-[#102724]/95 lg:hidden">
                <Link href="/portal/dashboard" className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#168c77] text-white">
                        <Activity size={21} />
                    </div>
                    <span className="font-bold tracking-wide">NOVA</span>
                </Link>

                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((value) => !value)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dce8e3] dark:border-[#294440]"
                    aria-label="Toggle navigation"
                >
                    {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </header>

            <div className="mx-auto flex min-h-screen max-w-[1600px]">
                {/* DESKTOP SIDEBAR */}
                <aside className="sticky top-0 hidden h-screen w-[270px] shrink-0 flex-col border-r border-[#e0eae5] bg-white px-5 py-7 dark:border-[#203c38] dark:bg-[#102724] lg:flex">
                    <Link href="/" className="mb-10 flex items-center gap-3 px-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#168c77] text-white">
                            <Activity size={25} />
                        </div>
                        <div>
                            <p className="text-lg font-extrabold tracking-wide">NOVA</p>
                            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#168c77] dark:text-[#70ddc4]">
                                Client Portal
                            </p>
                        </div>
                    </Link>

                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.17em] text-[#91a39e]">
                        Workspace
                    </p>

                    <nav className="space-y-1.5">
                        {navigation.map((item) => {
                            const active = pathname === item.href;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${active
                                        ? "bg-[#e5f5ef] text-[#168c77] dark:bg-[#1b413a] dark:text-[#70ddc4]"
                                        : "text-[#718681] hover:bg-[#f0f6f3] hover:text-[#168c77] dark:text-[#a2b8b2] dark:hover:bg-[#193630] dark:hover:text-[#70ddc4]"
                                        }`}
                                >
                                    <item.icon size={19} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-auto">
                        <Link
                            href="/"
                            className="mb-3 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#718681] transition hover:bg-[#f0f6f3] dark:text-[#a2b8b2] dark:hover:bg-[#193630]"
                        >
                            <ArrowLeft size={18} />
                            Back to website
                        </Link>

                        <div className="rounded-2xl border border-[#e0eae5] p-3 dark:border-[#294440]">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dff5ee] text-sm font-bold text-[#168c77] dark:bg-[#1b413a] dark:text-[#70ddc4]">
                                    {initials || "C"}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-bold">{session.fullName}</p>
                                    <p className="truncate text-xs text-[#8b9d98]">Client account</p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="mt-3 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs font-semibold text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                            >
                                <LogOut size={16} />
                                Sign out
                            </button>
                        </div>
                    </div>
                </aside>

                {/* MOBILE NAVIGATION */}
                {mobileMenuOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden">
                        <button
                            type="button"
                            aria-label="Close navigation"
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute inset-0 bg-black/50"
                        />
                        <aside className="absolute bottom-0 left-0 top-0 flex w-[290px] max-w-[85vw] flex-col bg-white p-5 shadow-2xl dark:bg-[#102724]">
                            <div className="mb-8 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Activity className="text-[#168c77]" size={25} />
                                    <span className="font-extrabold">NOVA</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setMobileMenuOpen(false)}
                                    aria-label="Close menu"
                                    className="rounded-lg p-2 hover:bg-[#f0f6f3] dark:hover:bg-[#193630]"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <nav className="space-y-2">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${pathname === item.href
                                            ? "bg-[#e5f5ef] text-[#168c77] dark:bg-[#1b413a] dark:text-[#70ddc4]"
                                            : "text-[#718681] dark:text-[#a2b8b2]"
                                            }`}
                                    >
                                        <item.icon size={19} />
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-auto space-y-3">
                                <div className="flex items-center gap-3 rounded-xl border border-[#e0eae5] p-3 dark:border-[#294440]">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dff5ee] font-bold text-[#168c77] dark:bg-[#1b413a] dark:text-[#70ddc4]">
                                        {initials || "C"}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-bold">{session.fullName}</p>
                                        <p className="text-xs text-[#8b9d98]">Client account</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                                >
                                    <LogOut size={18} />
                                    Sign out
                                </button>
                            </div>
                        </aside>
                    </div>
                )}

                {/* MAIN CONTENT */}
                <div className="min-w-0 flex-1">
                    <header className="hidden h-[76px] items-center justify-between border-b border-[#e0eae5] bg-white/80 px-8 backdrop-blur-xl dark:border-[#203c38] dark:bg-[#102724]/80 lg:flex xl:px-10">
                        <div>
                            <p className="text-sm font-semibold">Client Workspace</p>
                            <p className="mt-0.5 text-xs text-[#8b9d98]">
                                Your care journey, all in one place.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <ThemeToggle scope="client" />
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dff5ee] text-sm font-bold text-[#168c77] dark:bg-[#1b413a] dark:text-[#70ddc4]">
                                {initials || "C"}
                            </div>
                        </div>
                    </header>

                    <main className="mx-auto w-full max-w-[1300px] p-5 sm:p-7 lg:p-8 xl:p-10">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
