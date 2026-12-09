
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
    CalendarDays,
    Clock3,
    ArrowRight,
    X,
    MessageSquareText,
    ClipboardList,
    CalendarPlus,
} from "lucide-react";
import toast from "react-hot-toast";

import type { Appointment } from "@/types/appointment";
import type { CancellationRequest } from "@/types/client";

import {
    getClientAppointments,
    getClientCancellationRequests,
    createCancellationRequest,
} from "@/lib/client-portal";

const filters = [
    "all",
    "pending",
    "confirmed",
    "completed",
    "cancelled",
] as const;

const statusStyle: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
    confirmed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
    completed: "bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
    cancelled: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-300",
};

const CancellationSchema = Yup.object({
    reason: Yup.string()
        .trim()
        .min(5, "Please provide a little more detail")
        .max(300, "Maximum 300 characters")
        .required("Please enter a reason"),
});

function formatDate(value: string) {
    return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatTime(value: string) {
    const [hour, minute] = value.split(":");
    const date = new Date();
    date.setHours(Number(hour), Number(minute || 0));

    return date.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function ClientAppointmentsPage() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [requests, setRequests] = useState<CancellationRequest[]>([]);
    const [activeFilter, setActiveFilter] =
        useState<(typeof filters)[number]>("all");
    const [requestingId, setRequestingId] = useState<string | null>(null);

    const refreshData = () => {
        setAppointments(getClientAppointments());
        setRequests(getClientCancellationRequests());
    };

    useEffect(() => {
        refreshData();
    }, []);

    const filteredAppointments = useMemo(() => {
        if (activeFilter === "all") return appointments;

        return appointments.filter(
            (appointment) => appointment.status === activeFilter
        );
    }, [appointments, activeFilter]);

    const pendingRequests = requests.filter(
        (request) => request.status === "pending"
    );

    const handleCancellation = (
        appointmentId: string,
        reason: string,
        resetForm: () => void
    ) => {
        const result = createCancellationRequest(appointmentId, reason);

        if (!result) {
            toast.error("Unable to submit request. Please check its status.");
            return;
        }

        toast.success("Cancellation request submitted for review.");
        setRequestingId(null);
        resetForm();
        refreshData();
    };

    return (
        <div className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168c77] dark:text-[#70ddc4]">
                        Client workspace
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight">
                        My Appointments
                    </h1>
                    <p className="mt-2 text-sm text-[#82948e] dark:text-[#9bb2ad]">
                        View your bookings and manage your scheduled visits.
                    </p>
                </div>

                <Link
                    href="/appointment"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168c77] px-5 text-sm font-bold text-white transition hover:bg-[#107663]"
                >
                    <CalendarPlus size={17} />
                    Book appointment
                </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                {[
                    {
                        label: "Total bookings",
                        value: appointments.length,
                    },
                    {
                        label: "Upcoming / active",
                        value: appointments.filter(
                            (item) =>
                                item.status === "pending" ||
                                item.status === "confirmed"
                        ).length,
                    },
                    {
                        label: "Cancellation requests",
                        value: pendingRequests.length,
                    },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724]"
                    >
                        <p className="text-sm text-[#82948e] dark:text-[#9bb2ad]">
                            {item.label}
                        </p>
                        <p className="mt-3 text-3xl font-bold">{item.value}</p>
                    </div>
                ))}
            </div>

            <section className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724] sm:p-6">
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-bold">Booking history</h2>
                        <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                            All your appointments in one place
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActiveFilter(filter)}
                                className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize transition ${activeFilter === filter
                                        ? "bg-[#168c77] text-white"
                                        : "bg-[#f0f5f2] text-[#718681] hover:bg-[#e4f1eb] dark:bg-[#19332f] dark:text-[#b1c8c0] dark:hover:bg-[#204039]"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {filteredAppointments.length === 0 ? (
                    <div className="py-14 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                            <ClipboardList size={28} />
                        </div>
                        <h3 className="mt-4 font-bold">No appointments found</h3>
                        <p className="mt-2 text-sm text-[#82948e] dark:text-[#9bb2ad]">
                            {activeFilter === "all"
                                ? "Your bookings will appear here."
                                : `You do not have any ${activeFilter} appointments.`}
                        </p>
                        {activeFilter === "all" && (
                            <Link
                                href="/appointment"
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168c77] px-4 py-3 text-sm font-bold text-white"
                            >
                                Book your first appointment <ArrowRight size={16} />
                            </Link>
                        )}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {filteredAppointments.map((appointment) => {
                            const request = requests.find(
                                (item) => item.appointmentId === appointment.id
                            );

                            const canRequest =
                                appointment.status === "pending" ||
                                appointment.status === "confirmed";

                            return (
                                <article
                                    key={appointment.id}
                                    className="rounded-xl border border-[#e5eee9] p-4 dark:border-[#294440] sm:p-5"
                                >
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                                        <div className="flex gap-3">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                                                <CalendarDays size={21} />
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="font-bold">{appointment.service}</h3>
                                                <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                                                    Booking ID: {appointment.id.slice(0, 8)}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`w-fit rounded-full px-3 py-1.5 text-[11px] font-bold capitalize ${statusStyle[appointment.status] || statusStyle.pending
                                                }`}
                                        >
                                            {appointment.status}
                                        </span>
                                    </div>

                                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                        <div className="flex items-center gap-3 rounded-lg bg-[#f5f8f6] p-3 dark:bg-[#19332f]">
                                            <CalendarDays size={17} className="text-[#168c77]" />
                                            <div>
                                                <p className="text-[10px] text-[#82948e]">Date</p>
                                                <p className="mt-0.5 text-xs font-semibold">
                                                    {formatDate(appointment.appointmentDate)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 rounded-lg bg-[#f5f8f6] p-3 dark:bg-[#19332f]">
                                            <Clock3 size={17} className="text-[#168c77]" />
                                            <div>
                                                <p className="text-[10px] text-[#82948e]">Time</p>
                                                <p className="mt-0.5 text-xs font-semibold">
                                                    {formatTime(appointment.appointmentTime)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 rounded-lg border border-dashed border-[#dce8e3] p-3 dark:border-[#36554e]">
                                        <p className="text-xs text-[#82948e] dark:text-[#9bb2ad]">
                                            Assigned physiotherapist
                                        </p>
                                        <p className="mt-1 text-sm font-semibold">
                                            {appointment.assignedPhysio || "Not assigned yet"}
                                        </p>
                                    </div>

                                    {request && (
                                        <div className="mt-4 rounded-lg bg-amber-50 p-3 dark:bg-amber-500/10">
                                            <p className="text-xs font-bold text-amber-700 dark:text-amber-300">
                                                Cancellation request: {request.status}
                                            </p>
                                            <p className="mt-1 text-xs text-amber-700/80 dark:text-amber-200/70">
                                                {request.reason}
                                            </p>
                                        </div>
                                    )}

                                    {canRequest && !request && (
                                        <div className="mt-4">
                                            {requestingId === appointment.id ? (
                                                <Formik
                                                    initialValues={{ reason: "" }}
                                                    validationSchema={CancellationSchema}
                                                    onSubmit={(values, { setSubmitting, resetForm }) => {
                                                        handleCancellation(
                                                            appointment.id,
                                                            values.reason,
                                                            resetForm
                                                        );
                                                        setSubmitting(false);
                                                    }}
                                                >
                                                    {({ isSubmitting }) => (
                                                        <Form className="space-y-3 rounded-xl bg-[#f5f8f6] p-4 dark:bg-[#19332f]">
                                                            <div className="flex items-center justify-between">
                                                                <p className="text-sm font-bold">
                                                                    Request cancellation
                                                                </p>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setRequestingId(null)}
                                                                    className="rounded-lg p-1 text-[#82948e] hover:bg-white dark:hover:bg-[#294440]"
                                                                    aria-label="Close cancellation form"
                                                                >
                                                                    <X size={18} />
                                                                </button>
                                                            </div>

                                                            <Field
                                                                as="textarea"
                                                                name="reason"
                                                                rows={3}
                                                                maxLength={300}
                                                                placeholder="Please tell us why you want to cancel..."
                                                                className="w-full rounded-xl border border-[#dce8e3] bg-white p-3 text-sm text-[#173331] outline-none focus:border-[#168c77] dark:border-[#36554e] dark:bg-[#102724] dark:text-white"
                                                            />
                                                            <ErrorMessage
                                                                name="reason"
                                                                component="p"
                                                                className="text-xs text-red-500"
                                                            />

                                                            <button
                                                                type="submit"
                                                                disabled={isSubmitting}
                                                                className="rounded-lg bg-red-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-600 disabled:opacity-50"
                                                            >
                                                                Submit cancellation request
                                                            </button>
                                                        </Form>
                                                    )}
                                                </Formik>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() => setRequestingId(appointment.id)}
                                                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:text-red-300 dark:hover:bg-red-500/10"
                                                >
                                                    <MessageSquareText size={15} />
                                                    Request cancellation
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
