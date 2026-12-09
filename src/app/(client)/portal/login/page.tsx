
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, ArrowRight, Mail, Lock, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import ClientAuthLayout from "@/components/client/auth-layout";
import { loginClient } from "@/lib/client-auth";

const LoginSchema = Yup.object({
    email: Yup.string()
        .email("Please enter a valid email address")
        .required("Email address is required"),
    password: Yup.string().required("Password is required"),
});

export default function ClientLoginPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <ClientAuthLayout mode="login">
            <Formik
                initialValues={{ email: "", password: "" }}
                validationSchema={LoginSchema}
                onSubmit={async (values, { setSubmitting }) => {
                    try {
                        const result = loginClient(values.email, values.password);

                        if (!result) {
                            toast.error("Invalid email or password.");
                            return;
                        }

                        toast.success("Welcome back!");
                        router.push("/portal/dashboard");
                    } catch {
                        toast.error("Something went wrong. Please try again.");
                    } finally {
                        setSubmitting(false);
                    }
                }}
            >
                {({ isSubmitting }) => (
                    <Form className="space-y-5">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                Email address
                            </label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={19} />
                                <Field
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className="h-14 w-full rounded-xl border border-[#dce8e3] bg-white pl-12 pr-4 text-sm text-[#173331] transition placeholder:text-[#9aaba5] focus:border-[#2ba58d] focus:ring-4 focus:ring-[#2ba58d]/10 dark:border-[#294440] dark:bg-[#122b29] dark:text-white dark:focus:border-[#58cbb1] dark:focus:ring-[#58cbb1]/10"
                                />
                            </div>
                            <ErrorMessage name="email" component="p" className="mt-1.5 text-xs text-red-500" />
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label className="text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                    Password
                                </label>
                            </div>

                            <div className="relative">
                                <Lock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={19} />
                                <Field
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    className="h-14 w-full rounded-xl border border-[#dce8e3] bg-white pl-12 pr-12 text-sm text-[#173331] transition placeholder:text-[#9aaba5] focus:border-[#2ba58d] focus:ring-4 focus:ring-[#2ba58d]/10 dark:border-[#294440] dark:bg-[#122b29] dark:text-white dark:focus:border-[#58cbb1] dark:focus:ring-[#58cbb1]/10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((value) => !value)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8ba49d] transition hover:text-[#168c77]"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                            <ErrorMessage name="password" component="p" className="mt-1.5 text-xs text-red-500" />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#168c77] px-5 text-sm font-bold text-white shadow-lg shadow-[#168c77]/20 transition hover:bg-[#107663] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={19} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in to your account
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>

                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[#dce8e3] dark:border-[#294440]" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-[#f6f8f7] px-4 text-xs text-[#91a39e] dark:bg-[#0b2020]">
                                    NEW TO NOVA?
                                </span>
                            </div>
                        </div>

                        <Link
                            href="/portal/register"
                            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-[#cbded7] bg-transparent text-sm font-bold text-[#246b5e] transition hover:border-[#168c77] hover:bg-[#e9f6f1] dark:border-[#365b53] dark:text-[#9bd9cb] dark:hover:bg-[#173c37]"
                        >
                            Create a client account
                            <ArrowRight size={17} />
                        </Link>
                    </Form>
                )}
            </Formik>
        </ClientAuthLayout>
    );
}
