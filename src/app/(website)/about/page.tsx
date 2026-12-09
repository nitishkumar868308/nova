import Link from "next/link";
import {
    Activity,
    ArrowRight,
    HeartHandshake,
    ShieldCheck,
    Target,
    Users,
} from "lucide-react";
import MotionReveal from "@/components/ui/motion-reveal";

const values = [
    {
        icon: HeartHandshake,
        title: "Patient-First Care",
        description:
            "We focus on understanding each person's goals and creating a care experience around their individual needs.",
    },
    {
        icon: Target,
        title: "Goal-Oriented Approach",
        description:
            "Our approach is centred on meaningful progress, functional movement and practical recovery goals.",
    },
    {
        icon: ShieldCheck,
        title: "Thoughtful Guidance",
        description:
            "We aim to provide clear guidance and supportive care throughout your physiotherapy journey.",
    },
];

export default function AboutPage() {
    return (
        <main>
            <section className="relative overflow-hidden bg-[#103C3B] px-5 py-24 text-white sm:py-28">
                <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#7CCFC0]/15 blur-3xl" />
                <div className="relative mx-auto max-w-7xl">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#A9E6D9]">
                        About Nova
                    </p>
                    <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        Helping You Move Better and Live Stronger.
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
                        A supportive physiotherapy experience focused on movement,
                        recovery and helping you work towards your everyday goals.
                    </p>
                    <Link
                        href="/appointment"
                        className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#A9E6D9] px-7 py-3.5 font-semibold text-[#103C3B] transition hover:bg-white"
                    >
                        Book an Appointment <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            <section className="px-5 py-20 sm:py-24">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <MotionReveal direction="left">
                        <div className="relative overflow-hidden rounded-[2rem] bg-[#DDF3ED] p-8 sm:p-12">
                            <div className="flex min-h-[320px] flex-col justify-between">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#103C3B] text-white">
                                    <Activity size={32} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold uppercase tracking-widest text-[#397D70]">
                                        The Nova Approach
                                    </p>
                                    <h2 className="mt-3 max-w-md text-3xl font-bold text-[#103C3B] sm:text-4xl">
                                        Every movement is a step forward.
                                    </h2>
                                </div>
                            </div>
                            <div className="absolute -bottom-20 -right-12 h-52 w-52 rounded-full border-[28px] border-white/40" />
                        </div>
                    </MotionReveal>

                    <MotionReveal direction="right">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#398A7B]">
                                Who We Are
                            </p>
                            <h2 className="mt-4 text-3xl font-bold leading-tight text-[var(--foreground)] sm:text-4xl">
                                Supporting your journey towards better movement.
                            </h2>
                            <p className="mt-6 leading-8 text-[var(--muted-foreground)]">
                                Nova Physiotherapy &amp; Sports Centre is presented as a
                                movement and rehabilitation-focused clinic concept. Our
                                approach is built around understanding individual needs,
                                supporting mobility and helping people work towards their
                                activity goals.
                            </p>
                            <p className="mt-4 leading-8 text-[var(--muted-foreground)]">
                                Whether you want support with everyday movement, sports
                                recovery or improving physical performance, the aim is to make
                                your experience clear, supportive and goal-focused.
                            </p>
                            <Link
                                href="/services"
                                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#398A7B] hover:gap-3"
                            >
                                Explore Our Services <ArrowRight size={18} />
                            </Link>
                        </div>
                    </MotionReveal>
                </div>
            </section>

            <section className="bg-[var(--surface-muted)] px-5 py-20 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <MotionReveal>
                        <div className="mx-auto mb-12 max-w-2xl text-center">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#398A7B]">
                                What Matters to Us
                            </p>
                            <h2 className="nova-section-heading mt-3">
                                Care guided by the right values
                            </h2>
                        </div>
                    </MotionReveal>

                    <div className="grid gap-6 md:grid-cols-3">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <MotionReveal key={value.title} delay={index * 0.1}>
                                    <div className="nova-card h-full rounded-3xl p-7">
                                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF3ED] text-[#17675D]">
                                            <Icon size={27} />
                                        </div>
                                        <h3 className="text-xl font-bold text-[var(--foreground)]">
                                            {value.title}
                                        </h3>
                                        <p className="mt-3 leading-7 text-[var(--muted-foreground)]">
                                            {value.description}
                                        </p>
                                    </div>
                                </MotionReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="px-5 py-20">
                <div className="mx-auto flex max-w-5xl flex-col items-center rounded-[2rem] bg-[#103C3B] px-7 py-14 text-center text-white sm:px-12">
                    <Users size={34} className="text-[#A9E6D9]" />
                    <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
                        Let’s work towards your movement goals.
                    </h2>
                    <p className="mt-4 max-w-xl leading-7 text-white/70">
                        Explore the available services or request an appointment with the
                        Nova team.
                    </p>
                    <Link
                        href="/appointment"
                        className="mt-8 rounded-full bg-[#A9E6D9] px-7 py-3.5 font-semibold text-[#103C3B] transition hover:bg-white"
                    >
                        Request an Appointment
                    </Link>
                </div>
            </section>
        </main>
    );
}