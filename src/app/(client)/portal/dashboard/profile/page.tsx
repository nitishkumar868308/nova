
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
    UserRound,
    Mail,
    Phone,
    CalendarDays,
    Save,
    ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import {
    getCurrentClientAccount,
    updateClientProfile,
} from "@/lib/client-auth";

import type { ClientAccount } from "@/types/client";

const ProfileSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .required("Full name is required"),
    phone: Yup.string()
        .matches(/^[0-9+\-\s()]{7,20}$/, "Enter a valid phone number")
        .required("Phone number is required"),
});

const fieldClass =
    "h-12 w-full rounded-xl border border-[#dce8e3] bg-white px-4 text-sm text-[#173331] outline-none transition focus:border-[#168c77] focus:ring-4 focus:ring-[#168c77]/10 dark:border-[#294440] dark:bg-[#122b29] dark:text-white";

export default function ClientProfilePage() {
    const [account, setAccount] = useState<ClientAccount | null>(null);

    useEffect(() => {
        setAccount(getCurrentClientAccount());
    }, []);

    if (!account) {
        return (
            <div className="flex min-h-[40vh] items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#dce8e3] border-t-[#168c77]" />
            </div>
        );
    }

    const initials = account.fullName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

    return (
        <div className="mx-auto max-w-4xl space-y-7">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168c77] dark:text-[#70ddc4]">
                    Account settings
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight">
                    My Profile
                </h1>
                <p className="mt-2 text-sm text-[#82948e] dark:text-[#9bb2ad]">
                    View and update your account information.
                </p>
            </div>

            <section className="overflow-hidden rounded-2xl border border-[#e1ebe6] bg-white dark:border-[#203c38] dark:bg-[#102724]">
                <div className="bg-gradient-to-r from-[#0d6155] to-[#168c77] p-6 text-white sm:p-8">
                    <div className="flex flex-col items-center gap-4 sm:flex-row">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/20 bg-white/15 text-2xl font-bold">
                            {initials}
                        </div>
                        <div className="text-center sm:text-left">
                            <h2 className="text-xl font-bold">{account.fullName}</h2>
                            <p className="mt-1 text-sm text-white/70">{account.email}</p>
                            <span className="mt-3 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
                                Client account
                            </span>
                        </div>
                    </div>
                </div>

                <div className="p-5 sm:p-8">
                    <div className="mb-7">
                        <h3 className="text-lg font-bold">Personal information</h3>
                        <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                            Keep your contact information up to date.
                        </p>
                    </div>

                    <Formik
                        enableReinitialize
                        initialValues={{
                            fullName: account.fullName,
                            phone: account.phone,
                        }}
                        validationSchema={ProfileSchema}
                        onSubmit={(values, { setSubmitting }) => {
                            try {
                                const updated = updateClientProfile(values);

                                if (!updated) {
                                    toast.error("Unable to update profile.");
                                    return;
                                }

                                setAccount(updated);
                                toast.success("Profile updated successfully.");
                            } catch {
                                toast.error("Something went wrong.");
                            } finally {
                                setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Full name
                                    </label>
                                    <div className="relative">
                                        <UserRound
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82948e]"
                                        />
                                        <Field
                                            name="fullName"
                                            className={`${fieldClass} pl-11`}
                                            placeholder="Your full name"
                                        />
                                    </div>
                                    <ErrorMessage
                                        name="fullName"
                                        component="p"
                                        className="mt-1.5 text-xs text-red-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Email address
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82948e]"
                                        />
                                        <input
                                            value={account.email}
                                            disabled
                                            className={`${fieldClass} cursor-not-allowed pl-11 opacity-65`}
                                        />
                                    </div>
                                    <p className="mt-1.5 text-xs text-[#82948e]">
                                        Your registered email cannot be changed here.
                                    </p>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold">
                                        Phone number
                                    </label>
                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82948e]"
                                        />
                                        <Field
                                            name="phone"
                                            type="tel"
                                            className={`${fieldClass} pl-11`}
                                            placeholder="Your phone number"
                                        />
                                    </div>
                                    <ErrorMessage
                                        name="phone"
                                        component="p"
                                        className="mt-1.5 text-xs text-red-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#168c77] px-6 text-sm font-bold text-white transition hover:bg-[#107663] disabled:opacity-50"
                                >
                                    <Save size={17} />
                                    {isSubmitting ? "Saving..." : "Save changes"}
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </section>

            <section className="flex gap-4 rounded-2xl border border-[#dcebe4] bg-[#edf7f2] p-5 dark:border-[#294c40] dark:bg-[#173c35]">
                <ShieldCheck className="mt-1 shrink-0 text-[#168c77] dark:text-[#70ddc4]" size={22} />
                <div>
                    <h3 className="text-sm font-bold">Account information</h3>
                    <p className="mt-1 text-xs leading-6 text-[#718681] dark:text-[#a7c5ba]">
                        Account created on{" "}
                        {new Date(account.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })}
                        . This is a local demonstration account.
                    </p>
                </div>
            </section>
        </div>
    );
}
