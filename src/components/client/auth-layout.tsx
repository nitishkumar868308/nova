
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    Activity,
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    HeartPulse,
    ShieldCheck,
    Sparkles,
    Stethoscope,
} from "lucide-react";
import { ReactNode } from "react";
import ThemeToggle from "@/components/ui/theme-toggle";

interface ClientAuthLayoutProps {
    children: ReactNode;
    mode: "login" | "register";
}

export default function ClientAuthLayout({
    children,
    mode,
}: ClientAuthLayoutProps) {
    const isRegister = mode === "register";

    return (
        <main className="nova-auth min-h-screen bg-[#071b1b] text-white">
            <div className="grid min-h-screen lg:grid-cols-2">
                {/* LEFT VISUAL PANEL */}
                <section className="relative hidden min-h-screen overflow-hidden lg:flex lg:flex-col lg:justify-between">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=90')",
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-br from-[#062d2c]/95 via-[#073b38]/85 to-[#071b1b]/90" />

                    <div className="absolute -left-32 top-40 h-96 w-96 rounded-full bg-[#45c6ad]/15 blur-[100px]" />
                    <div className="absolute -bottom-20 right-0 h-96 w-96 rounded-full bg-[#f4a261]/10 blur-[100px]" />

                    <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
                        <Link href="/" className="flex w-fit items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54c9b0] text-[#062d2c] shadow-lg shadow-black/20">
                                <Activity size={27} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-xl font-bold tracking-wide">NOVA</p>
                                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#9bd9cb]">
                                    Physiotherapy & Sports Centre
                                </p>
                            </div>
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="max-w-xl py-12"
                        >
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-[#b8eee2] backdrop-blur-md">
                                <Sparkles size={15} />
                                Your wellness journey matters
                            </div>

                            <h1 className="text-5xl font-semibold leading-[1.15] tracking-tight xl:text-6xl">
                                Move Better.
                                <br />
                                Feel Stronger.
                                <br />
                                <span className="text-[#65d3ba]">Live Better.</span>
                            </h1>

                            <p className="mt-7 max-w-md text-base leading-8 text-white/70">
                                Take control of your recovery journey with a more connected
                                and convenient physiotherapy experience.
                            </p>

                            <div className="mt-10 space-y-5">
                                {[
                                    {
                                        icon: HeartPulse,
                                        title: "Personalised care",
                                        text: "A journey designed around your goals.",
                                    },
                                    {
                                        icon: ShieldCheck,
                                        title: "Stay connected",
                                        text: "Keep track of your appointments.",
                                    },
                                    {
                                        icon: Stethoscope,
                                        title: "Expert guidance",
                                        text: "Support throughout your recovery.",
                                    },
                                ].map((item) => (
                                    <div key={item.title} className="flex items-center gap-4">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#70ddc4]">
                                            <item.icon size={21} />
                                        </div>
                                        <div>
                                            <p className="font-semibold">{item.title}</p>
                                            <p className="mt-1 text-sm text-white/55">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <div className="flex items-center justify-between text-xs text-white/45">
                            <span>© 2026 Nova Physiotherapy</span>
                            <span>Move with confidence.</span>
                        </div>
                    </div>
                </section>

                {/* RIGHT FORM PANEL */}
                <section className="relative flex min-h-screen flex-col bg-[#f6f8f7] px-5 py-6 text-[#173331] transition-colors dark:bg-[#0b2020] dark:text-white sm:px-10 lg:px-12 xl:px-20">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-[#315b55] dark:text-[#9bd9cb] lg:hidden">
                            <Activity size={22} />
                            NOVA
                        </Link>

                        <div className="ml-auto">
                            <ThemeToggle scope="client" />
                        </div>
                    </div>

                    <div className="mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center py-10">
                        <Link
                            href="/"
                            className="mb-9 inline-flex w-fit items-center gap-2 text-sm text-[#6b8580] transition hover:text-[#1d8c79] dark:text-[#9ab5af] dark:hover:text-[#70ddc4]"
                        >
                            <ArrowLeft size={16} />
                            Back to website
                        </Link>

                        <div className="mb-8">
                            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#dff5ee] text-[#168c77] dark:bg-[#173c37] dark:text-[#70ddc4]">
                                {isRegister ? (
                                    <Sparkles size={24} />
                                ) : (
                                    <Activity size={24} />
                                )}
                            </div>

                            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#168c77] dark:text-[#70ddc4]">
                                {isRegister ? "Join Nova" : "Client Portal"}
                            </p>

                            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                {isRegister ? "Create your account" : "Welcome back"}
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-[#718681] dark:text-[#9bb2ad]">
                                {isRegister
                                    ? "Create your account and make your wellness journey easier."
                                    : "Sign in to manage your appointments and stay connected with your care."}
                            </p>
                        </div>

                        {children}

                        <p className="mt-9 text-center text-xs leading-5 text-[#8b9d98] dark:text-[#718c85]">
                            This is a demonstration client portal. Do not enter real or
                            sensitive medical information.
                        </p>
                    </div>

                    <div className="pt-5 text-center text-xs text-[#91a19c] dark:text-[#718c85]">
                        Secure experience · Designed around your recovery
                    </div>
                </section>
            </div>

            <style jsx global>{`
        .nova-auth input {
          color-scheme: inherit;
        }
        .nova-auth input::placeholder {
          color: #91a39e;
        }
        .nova-auth input:focus {
          outline: none;
        }
      `}</style>
        </main>
    );
}
