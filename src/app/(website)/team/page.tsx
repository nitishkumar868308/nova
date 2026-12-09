import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Users } from "lucide-react";
import MotionReveal from "@/components/ui/motion-reveal";
import { websiteTeam } from "@/data/website-data";

export default function TeamPage() {
    return (
        <main>
            <section className="bg-[#103C3B] px-5 py-20 text-white sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A9E6D9]">
                        Meet The Team
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                        People Who Support Your Journey.
                    </h1>
                    <p className="mt-6 max-w-2xl leading-8 text-white/75">
                        Get to know the people featured in our clinic demonstration
                        website. Replace these sample profiles with verified team
                        information before going live.
                    </p>
                </div>
            </section>

            <section className="px-5 py-20 sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#398A7B]">
                            Our People
                        </p>
                        <h2 className="nova-section-heading mt-3">
                            Meet the Nova Team
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--muted-foreground)]">
                            Our sample team section demonstrates how practitioner profiles
                            and areas of focus can be presented.
                        </p>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {websiteTeam.map((member, index) => (
                            <MotionReveal key={member.id} delay={index * 0.1}>
                                <article className="nova-card group overflow-hidden rounded-3xl">
                                    <div className="relative aspect-[4/4.2] overflow-hidden bg-[#DDF3ED]">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            fill
                                            unoptimized
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#17675D] backdrop-blur">
                                            Sample Profile
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-[var(--foreground)]">
                                            {member.name}
                                        </h3>
                                        <p className="mt-1 text-sm font-semibold text-[#398A7B]">
                                            {member.designation}
                                        </p>
                                        <div className="mt-4 flex items-start gap-2 text-sm leading-6 text-[var(--muted-foreground)]">
                                            <Award
                                                size={17}
                                                className="mt-1 shrink-0 text-[#398A7B]"
                                            />
                                            <span>{member.specialization}</span>
                                        </div>
                                    </div>
                                </article>
                            </MotionReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[var(--surface-muted)] px-5 py-16">
                <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
                    <Users size={34} className="text-[#398A7B]" />
                    <h2 className="mt-5 text-3xl font-bold text-[var(--foreground)]">
                        Want to connect with our team?
                    </h2>
                    <p className="mt-3 max-w-xl leading-7 text-[var(--muted-foreground)]">
                        Send an appointment request to get started with the clinic.
                    </p>
                    <Link
                        href="/appointment"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#103C3B] px-7 py-3.5 font-semibold text-white transition hover:bg-[#205B55]"
                    >
                        Request Appointment <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}