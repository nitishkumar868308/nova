
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
    UserRound,
    Mail,
    Phone,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
    CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import ClientAuthLayout from "@/components/client/auth-layout";
import { registerClient } from "@/lib/client-auth";

const RegisterSchema = Yup.object({
    fullName: Yup.string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .required("Full name is required"),
    email: Yup.string()
        .trim()
        .email("Please enter a valid email address")
        .required("Email address is required"),
    phone: Yup.string()
        .matches(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid phone number")
        .required("Phone number is required"),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),
});

const inputClass =
    "h-[52px] w-full rounded-xl border border-[#dce8e3] bg-white pl-11 pr-4 text-sm text-[#173331] transition placeholder:text-[#9aaba5] focus:border-[#2ba58d] focus:ring-4 focus:ring-[#2ba58d]/10 dark:border-[#294440] dark:bg-[#122b29] dark:text-white dark:focus:border-[#58cbb1] dark:focus:ring-[#58cbb1]/10";

export default function ClientRegisterPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <ClientAuthLayout mode="register">
            <Formik
                initialValues={{
                    fullName: "",
                    email: "",
                    phone: "",
                    password: "",
                    confirmPassword: "",
                }}
                validationSchema={RegisterSchema}
                onSubmit={(values, { setSubmitting }) => {
                    try {
                        const result = registerClient({
                            fullName: values.fullName.trim(),
                            email: values.email.trim(),
                            phone: values.phone.trim(),
                            password: values.password,
                        });

                        if (!result) {
                            toast.error("An account with this email may already exist.");
                            return;
                        }

                        toast.success("Account created successfully!");
                        router.push("/portal/login");
                    } catch (error) {
                        toast.error(
                            error instanceof Error
                                ? error.message
                                : "Unable to create your account."
                        );
                    } finally {
                        setSubmitting(false);
                    }
                }}
            >
                {({ isSubmitting }) => (
                    <Form className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                Full name
                            </label>
                            <div className="relative">
                                <UserRound className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={18} />
                                <Field
                                    name="fullName"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    className={inputClass}
                                />
                            </div>
                            <ErrorMessage name="fullName" component="p" className="mt-1 text-xs text-red-500" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                Email address
                            </label>
                            <div className="relative">
                                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={18} />
                                <Field
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className={inputClass}
                                />
                            </div>
                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                Phone number
                            </label>
                            <div className="relative">
                                <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={18} />
                                <Field
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="Enter your phone number"
                                    className={inputClass}
                                />
                            </div>
                            <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-500" />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={17} />
                                    <Field
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Min. 8 characters"
                                        className={`${inputClass} pl-10 pr-10`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((value) => !value)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8ba49d] hover:text-[#168c77]"
                                    >
                                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                </div>
                                <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-500" />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#31514c] dark:text-[#c8ded8]">
                                    Confirm password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8ba49d]" size={17} />
                                    <Field
                                        name="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Re-enter password"
                                        className={`${inputClass} pl-10 pr-10`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword((value) => !value)
                                        }
                                        aria-label={
                                            showConfirmPassword ? "Hide password" : "Show password"
                                        }
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8ba49d] hover:text-[#168c77]"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff size={17} />
                                        ) : (
                                            <Eye size={17} />
                                        )}
                                    </button>
                                </div>
                                <ErrorMessage name="confirmPassword" component="p" className="mt-1 text-xs text-red-500" />
                            </div>
                        </div>

                        <div className="flex items-start gap-2 pt-1 text-xs leading-5 text-[#7d918a] dark:text-[#9bb2ad]">
                            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#168c77]" />
                            By creating an account, you agree to use this demo portal with
                            test information only.
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#168c77] px-5 text-sm font-bold text-white shadow-lg shadow-[#168c77]/20 transition hover:bg-[#107663] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={19} className="animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create my account
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>

                        <p className="pt-2 text-center text-sm text-[#718681] dark:text-[#9bb2ad]">
                            Already have an account?{" "}
                            <Link
                                href="/portal/login"
                                className="font-bold text-[#168c77] transition hover:text-[#0d6d5b] dark:text-[#70ddc4] dark:hover:text-white"
                            >
                                Sign in
                            </Link>
                        </p>
                    </Form>
                )}
            </Formik>
        </ClientAuthLayout>
    );
}
