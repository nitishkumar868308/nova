"use client";

import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Send,
    ArrowRight,
} from "lucide-react";
import MotionReveal from "@/components/ui/motion-reveal";
import { setStorageItem, getStorageItem } from "@/lib/storage/local-storage";

const contactSchema = Yup.object({
    name: Yup.string().trim().min(2, "Name is too short").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    subject: Yup.string().trim().required("Please enter a subject"),
    message: Yup.string()
        .trim()
        .min(10, "Please enter at least 10 characters")
        .required("Message is required"),
});

const fieldClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted-foreground)] focus:border-[#398A7B] focus:ring-2 focus:ring-[#398A7B]/15";

export default function ContactPage() {
    return (
        <main>
            <section className="bg-[#103C3B] px-5 py-20 text-white sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A9E6D9]">
                        Get In Touch
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">
                        We’d Love to Hear From You.
                    </h1>
                    <p className="mt-6 max-w-2xl leading-8 text-white/75">
                        Have a question or want to know more about our services? Send us
                        an enquiry using the form below.
                    </p>
                </div>
            </section>

            <section className="px-5 py-20 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                    <MotionReveal direction="left">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#398A7B]">
                                Contact Information
                            </p>
                            <h2 className="mt-3 text-3xl font-bold text-[var(--foreground)]">
                                Let’s start a conversation
                            </h2>
                            <p className="mt-4 leading-7 text-[var(--muted-foreground)]">
                                The following contact details are placeholders for this
                                demonstration. Replace them with the clinic’s verified
                                information before publishing.
                            </p>

                            <div className="mt-9 space-y-6">
                                {[
                                    {
                                        icon: MapPin,
                                        title: "Clinic Address",
                                        value: "Address to be updated",
                                    },
                                    {
                                        icon: Phone,
                                        title: "Phone Number",
                                        value: "Contact number to be updated",
                                    },
                                    {
                                        icon: Mail,
                                        title: "Email Address",
                                        value: "Email address to be updated",
                                    },
                                    {
                                        icon: Clock,
                                        title: "Working Hours",
                                        value: "Clinic timings to be updated",
                                    },
                                ].map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div key={item.title} className="flex items-start gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DDF3ED] text-[#17675D]">
                                                <Icon size={21} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-[var(--foreground)]">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                                    {item.value}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-9 rounded-2xl bg-[#DDF3ED] p-6">
                                <h3 className="font-bold text-[#103C3B]">
                                    Looking to book a session?
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[#426D66]">
                                    You can send an appointment request directly.
                                </p>
                                <Link
                                    href="/appointment"
                                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#17675D]"
                                >
                                    Book Appointment <ArrowRight size={17} />
                                </Link>
                            </div>
                        </div>
                    </MotionReveal>

                    <MotionReveal direction="right">
                        <div className="nova-card rounded-3xl p-6 sm:p-9">
                            <h2 className="text-2xl font-bold text-[var(--foreground)]">
                                Send Us a Message
                            </h2>
                            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                                Fill in the details below and submit your enquiry.
                            </p>

                            <Formik
                                initialValues={{
                                    name: "",
                                    email: "",
                                    subject: "",
                                    message: "",
                                }}
                                validationSchema={contactSchema}
                                onSubmit={(values, { resetForm, setSubmitting }) => {
                                    try {
                                        const existing = getStorageItem<
                                            Array<Record<string, string>>
                                        >("nova_contact_messages", []);

                                        const updated = [
                                            {
                                                ...values,
                                                id: crypto.randomUUID(),
                                                createdAt: new Date().toISOString(),
                                            },
                                            ...existing,
                                        ];

                                        setStorageItem("nova_contact_messages", updated);
                                        toast.success("Your enquiry has been submitted.");
                                        resetForm();
                                    } catch {
                                        toast.error("Unable to submit your enquiry.");
                                    } finally {
                                        setSubmitting(false);
                                    }
                                }}
                            >
                                {({ isSubmitting }) => (
                                    <Form className="mt-7 space-y-5">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                Full Name
                                            </label>
                                            <Field
                                                name="name"
                                                placeholder="Enter your name"
                                                className={fieldClass}
                                            />
                                            <ErrorMessage
                                                name="name"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                Email Address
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
                                                Subject
                                            </label>
                                            <Field
                                                name="subject"
                                                placeholder="How can we help?"
                                                className={fieldClass}
                                            />
                                            <ErrorMessage
                                                name="subject"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
                                                Your Message
                                            </label>
                                            <Field
                                                as="textarea"
                                                name="message"
                                                rows={5}
                                                placeholder="Write your message..."
                                                className={`${fieldClass} resize-y`}
                                            />
                                            <ErrorMessage
                                                name="message"
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#103C3B] px-6 py-3.5 font-semibold text-white transition hover:bg-[#205B55] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {isSubmitting ? "Submitting..." : "Send Message"}
                                            <Send size={17} />
                                        </button>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    </MotionReveal>
                </div>
            </section>

            <section className="px-5 pb-20">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)] p-8 text-center sm:p-12">
                    <MapPin className="mx-auto text-[#398A7B]" size={32} />
                    <h2 className="mt-4 text-2xl font-bold text-[var(--foreground)]">
                        Find Our Clinic
                    </h2>
                    <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                        The clinic location and map will be added once the verified
                        address is available.
                    </p>
                    <div className="mt-6 flex min-h-32 items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]">
                        <p className="text-sm text-[var(--muted-foreground)]">
                            Clinic location map placeholder
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}