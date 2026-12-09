"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { CalendarDays, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import MotionReveal from "@/components/ui/motion-reveal";
import { websiteServices } from "@/data/website-data";
import { getStorageItem, setStorageItem } from "@/lib/storage/local-storage";
import type { Appointment } from "@/types/appointment";

const fieldClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-[#398A7B] focus:ring-2 focus:ring-[#398A7B]/15";

const validationSchema = Yup.object({
    clientName: Yup.string()
        .trim()
        .min(2, "Please enter at least 2 characters")
        .required("Full name is required"),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address")
        .required("Email is required"),
    phone: Yup.string()
        .required("Phone number is required")
        .test("valid-phone", "Enter a valid phone number", (value) => {
            const digits = (value || "").replace(/\D/g, "");
            return digits.length >= 7 && digits.length <= 15;
        }),
    service: Yup.string().required("Please select a service"),
    appointmentDate: Yup.string()
        .required("Please select a date")
        .test("future-date", "Please select today or a future date", (value) => {
            if (!value) return false;

            const selected = new Date(`${value}T00:00:00`);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            return selected >= today;
        }),
    appointmentTime: Yup.string().required("Please select a preferred time"),
    message: Yup.string().max(300, "Maximum 300 characters allowed"),
});

function useTodayDate() {
    const [todayDate, setTodayDate] = useState("");

    useEffect(() => {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        setTodayDate(`${year}-${month}-${day}`);
    }, []);

    return todayDate;
}

export default function AppointmentPage() {
    const todayDate = useTodayDate();

    return (
        <main>
            <section className="bg-[#103C3B] px-5 py-20 text-white sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A9E6D9]">
                        Book An Appointment
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">
                        Take the First Step Towards Better Movement.
                    </h1>
                    <p className="mt-6 max-w-2xl leading-8 text-white/75">
                        Share your details and preferred appointment time. Your request
                        will be submitted for clinic review.
                    </p>
                </div>
            </section>

            <section className="px-5 py-16 sm:py-20">
                <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1fr_340px]">
                    <MotionReveal direction="left">
                        <div className="nova-card rounded-3xl p-6 sm:p-9">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-[var(--foreground)]">
                                    Appointment Request
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
                                    Enter your basic details and choose your preferred service
                                    and time.
                                </p>
                            </div>

                            <Formik
                                initialValues={{
                                    clientName: "",
                                    email: "",
                                    phone: "",
                                    service: "",
                                    appointmentDate: "",
                                    appointmentTime: "",
                                    message: "",
                                }}
                                validationSchema={validationSchema}
                                onSubmit={(values, { resetForm, setSubmitting }) => {
                                    try {
                                        const appointments = getStorageItem<Appointment[]>(
                                            "nova_appointments",
                                            [],
                                        );

                                        const newAppointment: Appointment = {
                                            id: crypto.randomUUID(),
                                            ...values,
                                            status: "pending",
                                            createdAt: new Date().toISOString(),
                                        };

                                        setStorageItem("nova_appointments", [
                                            newAppointment,
                                            ...appointments,
                                        ]);

                                        toast.success("Appointment request submitted!");
                                        resetForm();
                                    } catch {
                                        toast.error("Unable to submit your request. Try again.");
                                    } finally {
                                        setSubmitting(false);
                                    }
                                }}
                            >
                                {({ isSubmitting }) => (
                                    <Form className="space-y-6">
                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                    Full Name *
                                                </label>
                                                <Field
                                                    name="clientName"
                                                    placeholder="Enter your full name"
                                                    className={fieldClass}
                                                />
                                                <ErrorMessage
                                                    name="clientName"
                                                    component="p"
                                                    className="mt-1 text-xs text-red-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                    Email Address *
                                                </label>
                                                <Field
                                                    name="email"
                                                    type="email"
                                                    placeholder="you@example.com"
                                                    className={fieldClass}
                                                />
                                                <ErrorMessage
                                                    name="email"
                                                    component="p"
                                                    className="mt-1 text-xs text-red-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                    Phone Number *
                                                </label>
                                                <Field
                                                    name="phone"
                                                    type="tel"
                                                    placeholder="Enter phone number"
                                                    className={fieldClass}
                                                />
                                                <ErrorMessage
                                                    name="phone"
                                                    component="p"
                                                    className="mt-1 text-xs text-red-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                    Select Service *
                                                </label>
                                                <Field
                                                    as="select"
                                                    name="service"
                                                    className={fieldClass}
                                                >
                                                    <option value="">Choose a service</option>
                                                    {websiteServices.map((service) => (
                                                        <option key={service.id} value={service.title}>
                                                            {service.title}
                                                        </option>
                                                    ))}
                                                </Field>
                                                <ErrorMessage
                                                    name="service"
                                                    component="p"
                                                    className="mt-1 text-xs text-red-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                    Preferred Date *
                                                </label>
                                                <Field
                                                    name="appointmentDate"
                                                    type="date"
                                                    min={todayDate}
                                                    className={fieldClass}
                                                />
                                                <ErrorMessage
                                                    name="appointmentDate"
                                                    component="p"
                                                    className="mt-1 text-xs text-red-500"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                    Preferred Time *
                                                </label>
                                                <Field
                                                    as="select"
                                                    name="appointmentTime"
                                                    className={fieldClass}
                                                >
                                                    <option value="">Choose a time</option>
                                                    <option value="09:00">09:00 AM</option>
                                                    <option value="10:00">10:00 AM</option>
                                                    <option value="11:00">11:00 AM</option>
                                                    <option value="12:00">12:00 PM</option>
                                                    <option value="14:00">02:00 PM</option>
                                                    <option value="15:00">03:00 PM</option>
                                                    <option value="16:00">04:00 PM</option>
                                                    <option value="17:00">05:00 PM</option>
                                                </Field>
                                                <ErrorMessage
                                                    name="appointmentTime"
                                                    component="p"
                                                    className="mt-1 text-xs text-red-500"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                Additional Message (Optional)
                                            </label>
                                            <Field
                                                as="textarea"
                                                name="message"
                                                rows={4}
                                                maxLength={300}
                                                placeholder="Any basic scheduling information you would like to share..."
                                                className={`${fieldClass} resize-y`}
                                            />
                                            <ErrorMessage
                                                name="message"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                                                Please do not include medical records or sensitive
                                                health information.
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#103C3B] px-6 py-4 font-semibold text-white transition hover:bg-[#205B55] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {isSubmitting
                                                ? "Submitting Request..."
                                                : "Submit Appointment Request"}
                                            <CalendarDays size={18} />
                                        </button>

                                        <p className="text-center text-xs leading-5 text-[var(--muted-foreground)]">
                                            Submitting this form sends a demo request to this
                                            browser&apos;s LocalStorage. It does not confirm an
                                            appointment with the clinic.
                                        </p>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    </MotionReveal>

                    <MotionReveal direction="right">
                        <aside className="space-y-5">
                            <div className="rounded-3xl bg-[#103C3B] p-7 text-white">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#A9E6D9]">
                                    <CheckCircle2 size={25} />
                                </div>
                                <h3 className="mt-5 text-xl font-bold">
                                    Simple Booking Process
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-white/70">
                                    Send your preferred details. The clinic can review your
                                    request and confirm availability.
                                </p>
                            </div>

                            <div className="nova-card rounded-3xl p-7">
                                <Clock className="text-[#398A7B]" size={26} />
                                <h3 className="mt-4 font-bold text-[var(--foreground)]">
                                    Preferred Time
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                                    The time selected is a preference only. Actual availability
                                    needs clinic confirmation.
                                </p>
                            </div>

                            <div className="nova-card rounded-3xl p-7">
                                <ShieldCheck className="text-[#398A7B]" size={26} />
                                <h3 className="mt-4 font-bold text-[var(--foreground)]">
                                    Your Information
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                                    This is a frontend demonstration. Do not enter real or
                                    sensitive personal information in this demo.
                                </p>
                            </div>

                            <div className="px-2 text-center">
                                <p className="text-sm text-[var(--muted-foreground)]">
                                    Have another question?
                                </p>
                                <Link
                                    href="/contact"
                                    className="mt-2 inline-block text-sm font-semibold text-[#398A7B] hover:underline"
                                >
                                    Contact the clinic
                                </Link>
                            </div>
                        </aside>
                    </MotionReveal>
                </div>
            </section>
        </main>
    );
}