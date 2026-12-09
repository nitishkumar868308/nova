"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import MotionReveal from "@/components/ui/motion-reveal";

const faqs = [
    {
        category: "Appointments",
        question: "How can I book an appointment?",
        answer:
            "You can submit an appointment request through our online booking form. The clinic team can then review your request and confirm availability.",
    },
    {
        category: "Appointments",
        question: "Can I reschedule my appointment?",
        answer:
            "You can contact the clinic to request a change. Any rescheduling will depend on appointment availability and clinic confirmation.",
    },
    {
        category: "Appointments",
        question: "How early should I arrive?",
        answer:
            "Please follow the arrival instructions shared by the clinic when your appointment is confirmed.",
    },
    {
        category: "Services",
        question: "Which physiotherapy service should I choose?",
        answer:
            "Choose the service that most closely matches your requirement. If you are unsure, contact the clinic team for guidance before selecting.",
    },
    {
        category: "Services",
        question: "How long does a physiotherapy session take?",
        answer:
            "Session duration can vary depending on the service and individual requirements. The clinic team can share the expected duration when confirming your appointment.",
    },
    {
        category: "Services",
        question: "Do I need a doctor's referral?",
        answer:
            "Referral requirements may vary depending on your circumstances and local requirements. Please check directly with the clinic.",
    },
    {
        category: "General",
        question: "Can I cancel my appointment?",
        answer:
            "You can contact the clinic to request cancellation. Please provide your booking details so the team can identify your appointment.",
    },
    {
        category: "General",
        question: "How can I contact the clinic?",
        answer:
            "Use the Contact page to submit your enquiry. The clinic's actual phone number, email and address should be added before the website goes live.",
    },
];

const categories = ["All", "Appointments", "Services", "General"];

export default function FAQsPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const filteredFaqs =
        activeCategory === "All"
            ? faqs
            : faqs.filter((faq) => faq.category === activeCategory);

    return (
        <main>
            <section className="bg-[#103C3B] px-5 py-20 text-white sm:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A9E6D9]">
                        Frequently Asked Questions
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-bold sm:text-5xl">
                        Got Questions? We’re Here to Help.
                    </h1>
                    <p className="mt-6 max-w-2xl leading-8 text-white/75">
                        Find answers to common questions about appointments, services and
                        getting started with Nova.
                    </p>
                </div>
            </section>

            <section className="px-5 py-20 sm:py-24">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-9 flex flex-wrap justify-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => {
                                    setActiveCategory(category);
                                    setOpenIndex(0);
                                }}
                                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeCategory === category
                                        ? "bg-[#103C3B] text-white"
                                        : "bg-[var(--surface-muted)] text-[var(--foreground)] hover:bg-[#DDF3ED] hover:text-[#103C3B]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4">
                        {filteredFaqs.map((faq, index) => {
                            const isOpen = openIndex === index;

                            return (
                                <MotionReveal key={faq.question} delay={index * 0.035}>
                                    <div className="nova-card overflow-hidden rounded-2xl">
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenIndex(isOpen ? null : index)}
                                            className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                                        >
                                            <span className="font-semibold text-[var(--foreground)]">
                                                {faq.question}
                                            </span>
                                            <span
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DDF3ED] text-[#17675D] transition-transform ${isOpen ? "rotate-180" : ""
                                                    }`}
                                            >
                                                <ChevronDown size={19} />
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div className="border-t border-[var(--border)] px-5 pb-6 pt-4 sm:px-6">
                                                <p className="leading-7 text-[var(--muted-foreground)]">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </MotionReveal>
                            );
                        })}
                    </div>

                    <div className="mt-14 rounded-3xl bg-[#DDF3ED] p-8 text-center sm:p-10">
                        <HelpCircle className="mx-auto text-[#17675D]" size={34} />
                        <h2 className="mt-4 text-2xl font-bold text-[#103C3B]">
                            Still have a question?
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-[#426D66]">
                            Send us your enquiry and the clinic team can help you with the
                            information you need.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#103C3B] px-7 py-3 font-semibold text-white transition hover:bg-[#205B55]"
                        >
                            <MessageCircle size={17} />
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}