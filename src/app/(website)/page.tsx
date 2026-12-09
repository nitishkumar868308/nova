
"use client";

import Image from "next/image";
import Link from "next/link";

import {
    Activity,
    Accessibility,
    ArrowRight,
    ArrowUpRight,
    Bone,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Dumbbell,
    HeartPulse,
    Move,
    ShieldCheck,
    Star,
    Users,
} from "lucide-react";

import { motion } from "motion/react";

import MotionReveal from "@/components/ui/motion-reveal";
import {
    websiteServices,
    websiteTeam,
    websiteTestimonials,
    websiteHighlights,
} from "@/data/website-data";

const serviceIcons = {
    activity: Activity,
    accessibility: Accessibility,
    "heart-pulse": HeartPulse,
    bone: Bone,
    dumbbell: Dumbbell,
    move: Move,
};

const highlightsIcons = [
    Users,
    Activity,
    ShieldCheck,
    CheckCircle2,
];

export default function HomePage() {
    return (
        <div className="overflow-hidden bg-[var(--nova-background)]">

            {/* HERO SECTION */}
            <section className="relative">
                <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">

                    <div className="relative z-10">
                        <MotionReveal>
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#087F75]/20 bg-[#087F75]/5 px-4 py-2">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-[#087F75]" />
                                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#087F75]">
                                    Physiotherapy & Sports Rehabilitation
                                </span>
                            </div>
                        </MotionReveal>

                        <MotionReveal delay={0.1}>
                            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight text-[var(--nova-foreground)] sm:text-6xl xl:text-[68px]">
                                Move Better.
                                <br />
                                Feel{" "}
                                <span className="relative inline-block text-[#087F75]">
                                    Stronger.
                                    <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-[#BCE9D9]/80" />
                                </span>
                                <br />
                                Live Better.
                            </h1>
                        </MotionReveal>

                        <MotionReveal delay={0.2}>
                            <p className="mt-7 max-w-lg text-base leading-8 text-[var(--nova-muted)] sm:text-lg">
                                Your journey towards better movement starts here.
                                Explore personalised physiotherapy and rehabilitation
                                support designed around your individual goals.
                            </p>
                        </MotionReveal>

                        <MotionReveal delay={0.3}>
                            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                                <Link
                                    href="/appointment"
                                    className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#087F75] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#087F75]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#075B57]"
                                >
                                    Book an Appointment
                                    <ArrowUpRight
                                        size={18}
                                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </Link>

                                <Link
                                    href="/services"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--nova-border)] px-7 py-4 text-sm font-bold text-[var(--nova-foreground)] transition-all hover:border-[#087F75] hover:text-[#087F75]"
                                >
                                    Explore Services
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </MotionReveal>

                        <MotionReveal delay={0.4}>
                            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[var(--nova-border)] pt-7">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#BCE9D9]/50 text-[#087F75]">
                                        <Activity size={22} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[var(--nova-foreground)]">
                                            Better Movement
                                        </p>
                                        <p className="text-xs text-[var(--nova-muted)]">
                                            Individual goals
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59A55]/15 text-[#D67B36]">
                                        <HeartPulse size={22} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[var(--nova-foreground)]">
                                            Guided Recovery
                                        </p>
                                        <p className="text-xs text-[var(--nova-muted)]">
                                            Personalised support
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </MotionReveal>
                    </div>

                    <MotionReveal direction="left" delay={0.2}>
                        <div className="relative mx-auto w-full max-w-[560px]">
                            <div className="absolute -right-6 -top-7 h-48 w-48 rounded-full bg-[#BCE9D9]/60 blur-3xl" />
                            <div className="absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-[#F59A55]/10 blur-3xl" />

                            <div className="relative h-[460px] overflow-hidden rounded-[36px] bg-[#DCEBE5] shadow-2xl shadow-[#075B57]/10 sm:h-[550px]">
                                <Image
                                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
                                    alt="Physiotherapy and rehabilitation environment"
                                    fill
                                    priority
                                    unoptimized
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#102D2B]/45 via-transparent to-transparent" />

                                <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-md">
                                    <p className="text-xs font-bold uppercase tracking-widest text-[#087F75]">
                                        Your movement matters
                                    </p>
                                    <p className="mt-2 text-xl font-bold text-[#173C38]">
                                        Every step is progress.
                                    </p>
                                    <p className="mt-1 text-sm text-[#657C77]">
                                        Start your journey with Nova.
                                    </p>
                                </div>
                            </div>

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -left-5 top-16 hidden rounded-2xl border border-[var(--nova-border)] bg-[var(--nova-surface)] p-4 shadow-xl sm:block"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#BCE9D9]/50 text-[#087F75]">
                                        <HeartPulse size={22} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-[var(--nova-foreground)]">
                                            Movement First
                                        </p>
                                        <p className="text-xs text-[var(--nova-muted)]">
                                            Recovery focused
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </MotionReveal>
                </div>

                <div className="absolute -bottom-24 -left-24 -z-0 h-72 w-72 rounded-full bg-[#BCE9D9]/20 blur-3xl" />
            </section>

            {/* ABOUT SECTION */}
            <section className="bg-[var(--nova-surface)] py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">

                    <MotionReveal direction="right">
                        <div className="relative mx-auto max-w-[520px]">
                            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[50px] border-l-2 border-t-2 border-[#087F75]" />

                            <div className="relative h-[420px] overflow-hidden rounded-[30px] bg-[#E0EBE6]">
                                <Image
                                    src="https://images.unsplash.com/photo-1538108149393-fbbd81895907"
                                    alt="Modern healthcare and rehabilitation space"
                                    fill
                                    unoptimized
                                    sizes="(max-width: 768px) 100vw, 45vw"
                                    className="object-cover"
                                />
                            </div>

                            <div className="absolute -bottom-7 -right-3 rounded-2xl bg-[#087F75] p-6 text-white shadow-xl sm:-right-7">
                                <Activity size={28} />
                                <p className="mt-3 text-lg font-bold">Movement</p>
                                <p className="text-xs text-white/75">Is the beginning</p>
                            </div>
                        </div>
                    </MotionReveal>

                    <MotionReveal direction="left">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F75]">
                                About Nova
                            </span>

                            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-[var(--nova-foreground)] sm:text-5xl">
                                Helping You Get Back to What You Love.
                            </h2>

                            <p className="mt-6 text-base leading-8 text-[var(--nova-muted)]">
                                At Nova Physiotherapy & Sports Centre, our focus is
                                helping people move with greater confidence and
                                work towards their individual recovery goals.
                            </p>

                            <p className="mt-4 text-sm leading-7 text-[var(--nova-muted)]">
                                From sports rehabilitation to everyday mobility,
                                we aim to make your physiotherapy experience
                                clear, supportive and centred around you.
                            </p>

                            <div className="mt-8 space-y-4">
                                {[
                                    "Individualised rehabilitation approach",
                                    "Movement and mobility focused sessions",
                                    "Support throughout your recovery journey",
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <CheckCircle2
                                            size={19}
                                            className="shrink-0 text-[#087F75]"
                                        />
                                        <span className="text-sm font-medium text-[var(--nova-foreground)]">
                                            {item}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/about"
                                className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-[#087F75] transition-all hover:gap-4"
                            >
                                Discover Nova
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </MotionReveal>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <MotionReveal>
                        <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                            <div className="max-w-2xl">
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F75]">
                                    What We Do
                                </span>

                                <h2 className="mt-4 text-4xl font-extrabold text-[var(--nova-foreground)] sm:text-5xl">
                                    Care That Moves You Forward.
                                </h2>

                                <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--nova-muted)]">
                                    Explore our physiotherapy and rehabilitation
                                    service areas, designed around different movement
                                    and recovery needs.
                                </p>
                            </div>

                            <Link
                                href="/services"
                                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#087F75]"
                            >
                                View All Services
                                <ArrowUpRight size={18} />
                            </Link>
                        </div>
                    </MotionReveal>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {websiteServices.map((service, index) => {
                            const Icon =
                                serviceIcons[
                                service.icon as keyof typeof serviceIcons
                                ] || Activity;

                            return (
                                <MotionReveal key={service.id} delay={index * 0.07}>
                                    <Link
                                        href="/services"
                                        className="group block h-full rounded-[22px] border border-[var(--nova-border)] bg-[var(--nova-surface)] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#087F75]/40 hover:shadow-xl hover:shadow-[#075B57]/5"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#BCE9D9]/40 text-[#087F75] transition-all group-hover:bg-[#087F75] group-hover:text-white">
                                                <Icon size={26} />
                                            </div>

                                            <span className="text-sm font-bold text-[var(--nova-muted)]/60">
                                                {service.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-7 text-xl font-bold text-[var(--nova-foreground)]">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[var(--nova-muted)]">
                                            {service.description}
                                        </p>

                                        <div className="mt-7 flex items-center justify-between border-t border-[var(--nova-border)] pt-5">
                                            <span className="text-xs font-medium text-[var(--nova-muted)]">
                                                {service.duration}
                                            </span>

                                            <ArrowUpRight
                                                size={19}
                                                className="text-[#087F75] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </div>
                                    </Link>
                                </MotionReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* WHY NOVA */}
            <section className="bg-[#102D2B] py-24 text-white">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <MotionReveal>
                        <div className="mx-auto mb-16 max-w-2xl text-center">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#65D5C2]">
                                The Nova Difference
                            </span>

                            <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
                                Your Journey. Your Goals. Your Progress.
                            </h2>

                            <p className="mt-5 text-sm leading-7 text-white/60">
                                A thoughtful approach to physiotherapy that puts
                                your movement goals and individual needs first.
                            </p>
                        </div>
                    </MotionReveal>

                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                        {websiteHighlights.map((item, index) => {
                            const Icon = highlightsIcons[index];

                            return (
                                <MotionReveal key={item.number} delay={index * 0.1}>
                                    <div className="border-l border-white/20 pl-6">
                                        <div className="flex items-center justify-between">
                                            <Icon size={28} className="text-[#65D5C2]" />
                                            <span className="text-sm font-semibold text-white/30">
                                                {item.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-7 text-lg font-bold">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-white/55">
                                            {item.description}
                                        </p>
                                    </div>
                                </MotionReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* TEAM SECTION */}
            <section className="bg-[var(--nova-surface)] py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <MotionReveal>
                        <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F75]">
                                    Meet The Team
                                </span>

                                <h2 className="mt-4 text-4xl font-extrabold text-[var(--nova-foreground)] sm:text-5xl">
                                    People Behind Your Progress.
                                </h2>
                            </div>

                            <Link
                                href="/team"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#087F75]"
                            >
                                Meet Our Team
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </MotionReveal>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {websiteTeam.map((person, index) => (
                            <MotionReveal key={person.id} delay={index * 0.1}>
                                <div className="group overflow-hidden rounded-[24px] border border-[var(--nova-border)] bg-[var(--nova-background)]">
                                    <div className="relative h-[330px] overflow-hidden bg-[#DCEBE5]">
                                        <Image
                                            src={person.image}
                                            alt={`${person.name}, illustrative demo team profile`}
                                            fill
                                            unoptimized
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[#075B57] backdrop-blur">
                                            DEMO PROFILE
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-[var(--nova-foreground)]">
                                            {person.name}
                                        </h3>

                                        <p className="mt-2 text-sm font-medium text-[#087F75]">
                                            {person.designation}
                                        </p>

                                        <p className="mt-2 text-xs text-[var(--nova-muted)]">
                                            {person.specialization}
                                        </p>
                                    </div>
                                </div>
                            </MotionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <MotionReveal>
                        <div className="mb-14 text-center">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#087F75]">
                                Patient Experiences
                            </span>

                            <h2 className="mt-4 text-4xl font-extrabold text-[var(--nova-foreground)] sm:text-5xl">
                                Every Journey Matters.
                            </h2>

                            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#D67B36]">
                                Illustrative demo testimonials — not actual patient reviews
                            </p>
                        </div>
                    </MotionReveal>

                    <div className="grid gap-6 md:grid-cols-3">
                        {websiteTestimonials.map((item, index) => (
                            <MotionReveal key={item.id} delay={index * 0.1}>
                                <div className="h-full rounded-[22px] border border-[var(--nova-border)] bg-[var(--nova-surface)] p-7">
                                    <div className="flex gap-1 text-[#E5A447]">
                                        {Array.from({ length: item.rating }).map((_, i) => (
                                            <Star key={i} size={16} fill="currentColor" />
                                        ))}
                                    </div>

                                    <p className="mt-6 text-sm leading-8 text-[var(--nova-muted)]">
                                        &quot;{item.message}&quot;
                                    </p>

                                    <div className="mt-7 border-t border-[var(--nova-border)] pt-5">
                                        <p className="font-bold text-[var(--nova-foreground)]">
                                            {item.name}
                                        </p>

                                        <p className="mt-1 text-xs text-[var(--nova-muted)]">
                                            {item.role}
                                        </p>
                                    </div>
                                </div>
                            </MotionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* APPOINTMENT CTA */}
            <section className="px-5 pb-24 lg:px-8">
                <MotionReveal>
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#087F75] px-7 py-16 text-white sm:px-14 lg:px-20">

                        <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />
                        <div className="absolute -bottom-36 right-52 h-72 w-72 rounded-full bg-[#65D5C2]/15 blur-3xl" />

                        <div className="relative z-10 max-w-2xl">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C3F4E9]">
                                Take The First Step
                            </span>

                            <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
                                Ready to Move Towards Better?
                            </h2>

                            <p className="mt-6 max-w-xl text-sm leading-8 text-white/80">
                                Start a conversation about your movement and
                                rehabilitation goals. Book an appointment with Nova.
                            </p>

                            <Link
                                href="/appointment"
                                className="relative z-20 mt-9 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold !text-black opacity-100 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E9FFF7]"
                            >
                                <span className="!text-black">
                                    Book Your Appointment
                                </span>

                                <ArrowUpRight size={18} className="!text-black" />
                            </Link>
                        </div>
                    </div>
                </MotionReveal>
            </section>

        </div>
    );
}
