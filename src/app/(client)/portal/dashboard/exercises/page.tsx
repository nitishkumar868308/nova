
"use client";

import { useState } from "react";
import {
    HeartPulse,
    Activity,
    Footprints,
    Accessibility,
    ShieldCheck,
    ChevronDown,
    Info,
} from "lucide-react";

const guides = [
    {
        category: "Mobility",
        title: "Gentle mobility awareness",
        description:
            "Learn about comfortable movement and maintaining everyday mobility.",
        duration: "General education",
        icon: Accessibility,
        points: [
            "Move within a comfortable, pain-free range.",
            "Avoid forcing a joint beyond its natural movement.",
            "Take breaks if you feel discomfort.",
        ],
    },
    {
        category: "Posture",
        title: "Everyday posture habits",
        description:
            "Simple awareness tips for sitting, standing and working comfortably.",
        duration: "Daily awareness",
        icon: Activity,
        points: [
            "Change your sitting position regularly.",
            "Keep frequently used items within easy reach.",
            "Take comfortable movement breaks during long sitting periods.",
        ],
    },
    {
        category: "Walking",
        title: "Walking and activity awareness",
        description:
            "Understand how to approach everyday walking and activity safely.",
        duration: "General education",
        icon: Footprints,
        points: [
            "Choose comfortable footwear and a suitable walking surface.",
            "Start activity at a level appropriate to your current ability.",
            "Stop if you experience unusual pain, dizziness or discomfort.",
        ],
    },
];

export default function ClientExercisesPage() {
    const [expanded, setExpanded] = useState<number | null>(0);

    return (
        <div className="space-y-7">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168c77] dark:text-[#70ddc4]">
                    Wellness resources
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight">
                    Exercise Guide
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#82948e] dark:text-[#9bb2ad]">
                    Explore general educational information about movement, mobility
                    and everyday activity.
                </p>
            </div>

            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d6155] to-[#168c77] p-6 text-white sm:p-8">
                <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full border-[30px] border-white/10" />
                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <HeartPulse size={30} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">Move at your own pace</h2>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                            Your physiotherapist can guide you on activities suitable for
                            your individual needs and recovery goals.
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                {guides.map((guide, index) => {
                    const Icon = guide.icon;
                    const isOpen = expanded === index;

                    return (
                        <article
                            key={guide.title}
                            className="overflow-hidden rounded-2xl border border-[#e1ebe6] bg-white dark:border-[#203c38] dark:bg-[#102724]"
                        >
                            <button
                                type="button"
                                onClick={() => setExpanded(isOpen ? null : index)}
                                className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                                    <Icon size={23} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#168c77] dark:text-[#70ddc4]">
                                        {guide.category}
                                    </p>
                                    <h3 className="mt-1 font-bold">{guide.title}</h3>
                                    <p className="mt-1 text-xs leading-5 text-[#82948e] dark:text-[#9bb2ad]">
                                        {guide.description}
                                    </p>
                                </div>

                                <ChevronDown
                                    size={20}
                                    className={`shrink-0 text-[#82948e] transition-transform ${isOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {isOpen && (
                                <div className="border-t border-[#e5eee9] px-5 py-5 dark:border-[#294440] sm:px-6">
                                    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#82948e]">
                                        General information
                                    </p>
                                    <ul className="space-y-3">
                                        {guide.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-3 text-sm leading-6 text-[#58716a] dark:text-[#b1c8c0]"
                                            >
                                                <ShieldCheck
                                                    size={17}
                                                    className="mt-1 shrink-0 text-[#168c77] dark:text-[#70ddc4]"
                                                />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </article>
                    );
                })}
            </section>

            <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/20 dark:bg-amber-500/10">
                <Info className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-300" size={20} />
                <div>
                    <h3 className="text-sm font-bold text-amber-800 dark:text-amber-200">
                        Important health notice
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-amber-800/80 dark:text-amber-100/70">
                        These are general educational examples, not prescribed exercises
                        or a treatment plan. Follow your physiotherapist's instructions.
                        Stop an activity if you experience pain, dizziness or unusual
                        symptoms and seek appropriate professional advice.
                    </p>
                </div>
            </div>
        </div>
    );
}
