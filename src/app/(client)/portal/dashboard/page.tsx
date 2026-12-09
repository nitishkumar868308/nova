
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Activity,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    HeartPulse,
    Plus,
    TrendingUp,
    UserRound,
} from "lucide-react";
import { getStorageItem } from "@/lib/storage/local-storage";
import { getClientSession } from "@/lib/client-auth";
import type { Appointment } from "@/types/appointment";
import type { ClientSession } from "@/types/client";

const STATUS_STYLES: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    confirmed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    completed: "bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
    cancelled: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300",
};

function formatDate(date: string) {
    if (!date) return "Date not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function formatTime(time: string) {
    if (!time) return "Time not available";

    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes || 0));

    return date.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function ClientDashboardPage() {
    const [session, setSession] = useState<ClientSession | null>(null);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const currentSession = getClientSession();
        setSession(currentSession);

        if (currentSession?.email) {
            const allAppointments = getStorageItem<Appointment[]>(
                "nova_appointments",
                []
            );

            const clientAppointments = allAppointments
                .filter(
                    (appointment) =>
                        appointment.email.toLowerCase() ===
                        currentSession.email.toLowerCase()
                )
                .sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );

            setAppointments(clientAppointments);
        }

        setLoaded(true);
    }, []);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingAppointments = useMemo(() => {
        return appointments
            .filter((appointment) => {
                const appointmentDate = new Date(
                    `${appointment.appointmentDate}T00:00:00`
                );

                return (
                    appointmentDate >= today &&
                    appointment.status !== "cancelled" &&
                    appointment.status !== "completed"
                );
            })
            .sort(
                (a, b) =>
                    new Date(`${a.appointmentDate}T00:00:00`).getTime() -
                    new Date(`${b.appointmentDate}T00:00:00`).getTime()
            );
    }, [appointments]);

    const completedCount = appointments.filter(
        (item) => item.status === "completed"
    ).length;

    const pendingCount = appointments.filter(
        (item) => item.status === "pending"
    ).length;

    if (!loaded || !session) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#dce8e3] border-t-[#168c77]" />
            </div>
        );
    }

    const firstName = session.fullName.split(" ")[0];

    return (
        <div className="space-y-8">
            {/* WELCOME BANNER */}
            <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0d6155] via-[#137f6d] to-[#1a9b82] p-6 text-white shadow-xl shadow-[#0d6155]/10 sm:p-9">
                <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
                <div className="absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-[#75e0c5]/10 blur-3xl" />

                <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
                    <div className="max-w-xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-[#d7fff3]">
                            <Activity size={14} />
                            Your health journey
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Hello, {firstName}!
                        </h1>

                        <p className="mt-3 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                            Welcome to your Nova client portal. Keep track of your
                            appointments and stay connected with your recovery journey.
                        </p>

                        <Link
                            href="/appointment"
                            className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#116c5d] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eafff7]"
                        >
                            <Plus size={18} />
                            Book an appointment
                        </Link>
                    </div>

                    <div className="hidden h-40 w-40 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md md:flex">
                        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/10">
                            <HeartPulse size={58} strokeWidth={1.3} />
                        </div>
                    </div>
                </div>
            </section>

            {/* SUMMARY CARDS */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    {
                        label: "Total appointments",
                        value: appointments.length,
                        icon: CalendarDays,
                        color: "bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]",
                    },
                    {
                        label: "Upcoming appointments",
                        value: upcomingAppointments.length,
                        icon: Clock3,
                        color: "bg-[#fff2df] text-[#c27a22] dark:bg-[#46351e] dark:text-[#ffc879]",
                    },
                    {
                        label: "Completed sessions",
                        value: completedCount,
                        icon: CheckCircle2,
                        color: "bg-[#e5efff] text-[#477bd0] dark:bg-[#1d3150] dark:text-[#91baff]",
                    },
                    {
                        label: "Awaiting confirmation",
                        value: pendingCount,
                        icon: TrendingUp,
                        color: "bg-[#f4eafa] text-[#9863bd] dark:bg-[#382449] dark:text-[#d5a5f4]",
                    },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="rounded-2xl border border-[#e1ebe6] bg-white p-5 shadow-sm dark:border-[#203c38] dark:bg-[#102724]"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium text-[#82948e] dark:text-[#9bb2ad]">
                                {item.label}
                            </p>
                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                                <item.icon size={21} />
                            </div>
                        </div>
                        <p className="mt-5 text-3xl font-bold tracking-tight">
                            {item.value}
                        </p>
                    </div>
                ))}
            </section>

            {/* APPOINTMENTS */}
            <section className="grid gap-6 xl:grid-cols-[1.55fr_0.85fr]">
                <div className="overflow-hidden rounded-2xl border border-[#e1ebe6] bg-white dark:border-[#203c38] dark:bg-[#102724]">
                    <div className="flex items-center justify-between gap-3 border-b border-[#e9efec] p-5 dark:border-[#203c38] sm:p-6">
                        <div>
                            <h2 className="text-lg font-bold">Upcoming appointments</h2>
                            <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                                Your next scheduled visits
                            </p>
                        </div>
                        <Link
                            href="/portal/dashboard/appointments"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#168c77] hover:underline dark:text-[#70ddc4]"
                        >
                            View all <ArrowRight size={14} />
                        </Link>
                    </div>

                    <div className="p-5 sm:p-6">
                        {upcomingAppointments.length === 0 ? (
                            <div className="py-10 text-center">
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                                    <CalendarDays size={25} />
                                </div>
                                <h3 className="mt-4 font-bold">No upcoming appointments</h3>
                                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#82948e] dark:text-[#9bb2ad]">
                                    Your upcoming appointments will appear here once you book
                                    a session.
                                </p>
                                <Link
                                    href="/appointment"
                                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168c77] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#107663]"
                                >
                                    Book your first session <ArrowRight size={16} />
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {upcomingAppointments.slice(0, 4).map((appointment) => (
                                    <div
                                        key={appointment.id}
                                        className="flex flex-col justify-between gap-4 rounded-xl border border-[#e9efec] p-4 dark:border-[#294440] sm:flex-row sm:items-center"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                                                <CalendarDays size={19} />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-bold">{appointment.service}</h3>
                                                <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                                                    {formatDate(appointment.appointmentDate)}
                                                    {" · "}
                                                    {formatTime(appointment.appointmentTime)}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`w-fit rounded-full px-3 py-1.5 text-[11px] font-bold capitalize ${STATUS_STYLES[appointment.status] || STATUS_STYLES.pending
                                                }`}
                                        >
                                            {appointment.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* QUICK ACTIONS */}
                <div className="space-y-5">
                    <div className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724] sm:p-6">
                        <h2 className="text-lg font-bold">Quick actions</h2>
                        <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                            Manage your client account
                        </p>

                        <div className="mt-5 space-y-3">
                            <Link
                                href="/appointment"
                                className="flex items-center justify-between rounded-xl bg-[#eaf6f1] p-4 text-[#176d5d] transition hover:bg-[#d9f0e7] dark:bg-[#173c35] dark:text-[#a5e8d7] dark:hover:bg-[#1d4a40]"
                            >
                                <span className="flex items-center gap-3 text-sm font-semibold">
                                    <Plus size={19} />
                                    Book appointment
                                </span>
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href="/portal/dashboard/appointments"
                                className="flex items-center justify-between rounded-xl bg-[#f2f6f4] p-4 text-[#47635c] transition hover:bg-[#e8f0ec] dark:bg-[#19332f] dark:text-[#c1d9d1] dark:hover:bg-[#204039]"
                            >
                                <span className="flex items-center gap-3 text-sm font-semibold">
                                    <CalendarDays size={19} />
                                    Manage appointments
                                </span>
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href="/portal/dashboard/profile"
                                className="flex items-center justify-between rounded-xl bg-[#f2f6f4] p-4 text-[#47635c] transition hover:bg-[#e8f0ec] dark:bg-[#19332f] dark:text-[#c1d9d1] dark:hover:bg-[#204039]"
                            >
                                <span className="flex items-center gap-3 text-sm font-semibold">
                                    <UserRound size={19} />
                                    Update profile
                                </span>
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#d7ebe2] bg-gradient-to-br from-[#e9f7f1] to-[#f6fbf8] p-5 dark:border-[#294c40] dark:from-[#173c35] dark:to-[#102724] sm:p-6">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#168c77] shadow-sm dark:bg-[#21483e] dark:text-[#70ddc4]">
                            <HeartPulse size={23} />
                        </div>
                        <h3 className="mt-4 font-bold">Your recovery matters</h3>
                        <p className="mt-2 text-sm leading-6 text-[#6f8980] dark:text-[#a7c5ba]">
                            Follow the guidance shared by your physiotherapist and stay
                            consistent with your care plan.
                        </p>
                        <p className="mt-4 text-[10px] leading-5 text-[#829b91] dark:text-[#87aa9d]">
                            General reminder only. This portal does not provide medical
                            advice or personalised treatment instructions.
                        </p>
                    </div>
                </div>
            </section>

            {/* RECENT APPOINTMENT ACTIVITY */}
            <section className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724] sm:p-6">
                <div className="mb-5">
                    <h2 className="text-lg font-bold">Recent appointment activity</h2>
                    <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                        Your latest booking records
                    </p>
                </div>

                {appointments.length === 0 ? (
                    <p className="py-5 text-center text-sm text-[#82948e] dark:text-[#9bb2ad]">
                        No appointment activity available yet.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {appointments.slice(0, 3).map((appointment) => (
                            <div
                                key={appointment.id}
                                className="flex items-center gap-3"
                            >
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                                    <CalendarDays size={18} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold">
                                        {appointment.service}
                                    </p>
                                    <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                                        Booked on{" "}
                                        {new Date(appointment.createdAt).toLocaleDateString(
                                            "en-IN",
                                            { day: "numeric", month: "short", year: "numeric" }
                                        )}
                                    </p>
                                </div>
                                <span
                                    className={`rounded-full px-3 py-1 text-[10px] font-bold capitalize ${STATUS_STYLES[appointment.status] || STATUS_STYLES.pending
                                        }`}
                                >
                                    {appointment.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
