
import Link from "next/link";
import {
    Activity,
    ArrowUpRight,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Team", href: "/team" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
];

const services = [
    "Sports Injury Rehabilitation",
    "Back & Neck Pain",
    "Post-Surgery Rehabilitation",
    "Sports Performance & Recovery",
];

export default function Footer() {
    return (
        <footer className="bg-[#102D2B] text-white">
            <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 lg:px-8">

                <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">

                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#35B7A6] text-[#102D2B]">
                                <Activity size={25} />
                            </div>

                            <div>
                                <h2 className="text-xl font-extrabold tracking-[0.12em]">
                                    NOVA
                                </h2>
                                <p className="text-[9px] uppercase tracking-widest text-white/60">
                                    Physiotherapy & Sports Centre
                                </p>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
                            Supporting better movement, recovery and everyday
                            mobility through personalised physiotherapy.
                        </p>


                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-bold">Quick Links</h3>

                        <ul className="space-y-4">
                            {quickLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-white/60 transition-colors hover:text-[#65D5C2]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-bold">Our Services</h3>

                        <ul className="space-y-4">
                            {services.map((service) => (
                                <li
                                    key={service}
                                    className="text-sm leading-6 text-white/60"
                                >
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-sm font-bold">Get In Touch</h3>

                        <div className="space-y-5">
                            <div className="flex items-start gap-3">
                                <MapPin size={18} className="mt-1 shrink-0 text-[#65D5C2]" />
                                <p className="text-sm leading-6 text-white/60">
                                    Clinic address to be updated
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <Phone size={18} className="text-[#65D5C2]" />
                                <span className="text-sm text-white/60">
                                    Contact number to be updated
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                <Mail size={18} className="text-[#65D5C2]" />
                                <span className="text-sm text-white/60">
                                    Email to be updated
                                </span>
                            </div>
                        </div>

                        <Link
                            href="/appointment"
                            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#65D5C2] hover:text-white"
                        >
                            Book your session
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-white/45 sm:flex-row">
                    <p>
                        © 2026 Nova Physiotherapy & Sports Centre.
                        All rights reserved.
                    </p>

                    <p>Designed for better movement and recovery.</p>
                </div>
            </div>
        </footer>
    );
}
