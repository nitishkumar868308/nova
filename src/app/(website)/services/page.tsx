import Link from "next/link";
import {
    Activity,
    ArrowRight,
    Bone,
    Dumbbell,
    HeartPulse,
    Move,
    ShieldCheck,
} from "lucide-react";
import MotionReveal from "@/components/ui/motion-reveal";
import { websiteServices } from "@/data/website-data";

const serviceIcons = [
    Activity,
    Bone,
    HeartPulse,
    Move,
    Dumbbell,
    ShieldCheck,
];

export default function ServicesPage() {
    return (
        <main>
            <section className="bg-[#103C3B] px-5 py-20 text-white sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A9E6D9]">
                        What We Offer
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                        Physiotherapy Services Designed Around Your Goals.
                    </h1>
                    <p className="mt-6 max-w-2xl leading-8 text-white/75">
                        Explore our range of physiotherapy and movement-focused services.
                        The right plan depends on your individual needs and assessment.
                    </p>
                </div>
            </section>

            <section className="px-5 py-20 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#398A7B]">
                                Our Services
                            </p>
                            <h2 className="nova-section-heading mt-3">
                                Find the support you need
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-7 text-[var(--muted-foreground)]">
                            Service descriptions are illustrative and should be confirmed
                            with the clinic before publication.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {websiteServices.map((service, index) => {
                            const Icon = serviceIcons[index % serviceIcons.length];

                            return (
                                <MotionReveal key={service.id} delay={index * 0.06}>
                                    <article
                                        id={service.id}
                                        className="nova-card group flex h-full flex-col rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <div className="mb-7 flex items-center justify-between">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDF3ED] text-[#17675D] transition group-hover:bg-[#103C3B] group-hover:text-white">
                                                <Icon size={27} />
                                            </div>
                                            <span className="text-sm font-semibold tracking-widest text-[#398A7B]">
                                                {service.number}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-[var(--foreground)]">
                                            {service.title}
                                        </h3>
                                        <p className="mt-3 flex-1 leading-7 text-[var(--muted-foreground)]">
                                            {service.description}
                                        </p>

                                        <div className="mt-6 border-t border-[var(--border)] pt-5">
                                            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
                                                {service.duration}
                                            </p>
                                            <Link
                                                href="/appointment"
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#398A7B] transition group-hover:gap-3"
                                            >
                                                Request Appointment <ArrowRight size={17} />
                                            </Link>
                                        </div>
                                    </article>
                                </MotionReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="bg-[var(--surface-muted)] px-5 py-20">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 rounded-3xl bg-[#DDF3ED] p-8 sm:flex-row sm:p-12">
                    <div className="max-w-2xl">
                        <h2 className="text-2xl font-bold text-[#103C3B] sm:text-3xl">
                            Not sure which service is right for you?
                        </h2>
                        <p className="mt-3 leading-7 text-[#426D66]">
                            Send an appointment request and discuss your requirements with
                            the clinic team.
                        </p>
                    </div>
                    <Link
                        href="/appointment"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#103C3B] px-7 py-3.5 font-semibold text-white transition hover:bg-[#205B55]"
                    >
                        Book Appointment <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}