'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import SiteShell from '@/components/story/SiteShell';
import Reveal from '@/components/story/Reveal';
import { LOCATIONS, LocalTime } from '@/components/story/Offices';

const DOORS = [
    {
        name: 'Founder & CEO',
        lead: 'Krithik R.',
        email: 'krithik@apexonestudio.com',
        subject: 'Strategic Inquiry',
        desc: 'Strategic partnerships & sovereign inquiries.'
    },
    {
        name: 'New Business',
        lead: 'Expansion Team',
        email: 'info@apexonestudio.com',
        subject: 'New Project Initiation',
        desc: 'Initialize Growth OS & Enterprise protocols.'
    },
    {
        name: 'Admission / Careers',
        lead: 'Talent Guild',
        email: 'apexonestudio@gmail.com',
        subject: 'Admission Protocol 2026',
        desc: 'Submit admission protocols for decentralized nodes.'
    }
];

const NEXT_STEPS = [
    ['We respond', 'Our strategic team initializes a connection within 24 operational hours.'],
    ['We audit', 'A complimentary revenue and attribution audit. Insight-first. Pure math.'],
    ['We deploy', 'A sovereign deployment plan, with your target ROI verified inside 90 days.']
];

export default function ContactClient() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        const form = e.currentTarget;
        const formData = new FormData(form);
        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "ff0a4001-5e4f-4bf6-b126-b307852d233d";
        formData.append("access_key", accessKey);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                setSubmitStatus('success');
                form.reset();
            } else {
                setSubmitStatus('error');
                console.error("Form submission error:", data.message);
            }
        } catch (error) {
            setSubmitStatus('error');
            console.error("Network error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SiteShell>
            {/* Opening */}
            <section className="tone-dark bg-black pt-40 md:pt-48 pb-20">
                <div className="shell max-w-6xl">
                    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-semibold text-[#2997ff]">
                        Transmission Hub
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 text-[3.4rem] sm:text-8xl lg:text-[9rem] leading-[0.9] font-bold tracking-[-0.06em] text-[#f5f5f7]"
                    >
                        Reach <span className="text-[#86868b]">The Core.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-8 text-xl md:text-2xl text-[#86868b] max-w-2xl leading-relaxed"
                    >
                        Initialize a new project, submit an admission protocol, or reach our strategic leadership directly via the sovereign hub.
                    </motion.p>

                    {/* Three doors */}
                    <ul className="mt-20 border-t border-white/15">
                        {DOORS.map((d, i) => (
                            <motion.li
                                key={d.name}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <a
                                    href={`mailto:${d.email}?subject=${encodeURIComponent(d.subject)}`}
                                    className="group relative grid md:grid-cols-12 gap-2 md:gap-8 items-baseline py-8 md:py-10 border-b border-white/15 overflow-hidden"
                                >
                                    <span className="absolute inset-0 bg-[#2997ff] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" aria-hidden />
                                    <span className="relative md:col-span-3 text-[13px] font-semibold text-[#86868b] group-hover:text-white/80 transition-colors">{d.name}</span>
                                    <span className="relative md:col-span-5 text-3xl md:text-5xl font-bold tracking-[-0.04em] text-[#f5f5f7] group-hover:text-white group-hover:translate-x-3 transition-all duration-500">
                                        {d.lead}
                                    </span>
                                    <span className="relative md:col-span-4 flex items-center justify-between gap-4 text-[15px] text-[#86868b] group-hover:text-white transition-colors">
                                        <span>
                                            <span className="block">{d.desc}</span>
                                            <span className="block text-[#f5f5f7] group-hover:text-white font-semibold">{d.email}</span>
                                        </span>
                                        <span className="text-2xl group-hover:translate-x-1 transition-transform" aria-hidden>→</span>
                                    </span>
                                </a>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Intake */}
            <section className="tone-grey chapter">
                <div className="shell max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
                    <div className="lg:col-span-5">
                        <div className="lg:sticky lg:top-28">
                            <Reveal>
                                <h2 className="text-5xl md:text-6xl font-bold tracking-[-0.045em] text-ink">Transmission.</h2>
                                <p className="text-ink-soft text-lg mt-4">Establish a secure connection with the core hub.</p>
                                <ol className="mt-12 border-t-2 border-ink">
                                    {NEXT_STEPS.map(([t, d], i) => (
                                        <li key={t} className="grid grid-cols-[3rem_1fr] gap-2 py-5 border-b border-line">
                                            <span className="text-2xl font-bold text-ink-soft tabular-nums">{i + 1}</span>
                                            <span>
                                                <span className="block text-lg font-semibold text-ink">{t}</span>
                                                <span className="block text-[15px] text-ink-soft leading-relaxed">{d}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ol>
                            </Reveal>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <Reveal>
                            <div className="bg-card rounded-[24px] p-7 sm:p-12">
                                <AnimatePresence mode="wait">
                                    {submitStatus === 'success' && (
                                        <motion.div
                                            key="ok"
                                            initial={{ opacity: 0, y: 20, rotateX: -20 }}
                                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            className="relative mb-10 border-l-2 border-growth pl-5 py-2"
                                            role="status"
                                        >
                                            <p className="text-sm font-semibold text-growth mb-1">Protocol Accepted</p>
                                            <p className="text-ink text-[15px] leading-relaxed">
                                                Response node established successfully. Our strategic team will initialize a connection within 24 operational hours.
                                            </p>
                                        </motion.div>
                                    )}
                                    {submitStatus === 'error' && (
                                        <motion.div
                                            key="retry"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            className="relative mb-10 border-l-2 border-[#0071e3] pl-5 py-2"
                                            role="status"
                                        >
                                            <p className="text-sm font-semibold text-link mb-1">One More Moment</p>
                                            <p className="text-ink text-[15px] leading-relaxed">
                                                Let&apos;s send that once more — or reach the core directly at{' '}
                                                <a href="mailto:apexonestudio@gmail.com" className="text-link underline underline-offset-4">apexonestudio@gmail.com</a>.
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <form onSubmit={handleSubmit} className="relative space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <label className="block space-y-2">
                                            <span className="text-[13px] font-semibold text-ink">Identity</span>
                                            <input type="text" name="name" required autoComplete="name" className="field" placeholder="Full Name" />
                                        </label>
                                        <label className="block space-y-2">
                                            <span className="text-[13px] font-semibold text-ink">Network</span>
                                            <input type="email" name="email" required autoComplete="email" className="field" placeholder="Email Address" />
                                        </label>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <label className="block space-y-2">
                                            <span className="text-[13px] font-semibold text-ink">Entity</span>
                                            <input type="text" name="company" autoComplete="organization" className="field" placeholder="Company Name" />
                                        </label>
                                        <label className="block space-y-2">
                                            <span className="text-[13px] font-semibold text-ink">Protocol Type</span>
                                            <select name="subject" className="field cursor-pointer">
                                                <option>Growth OS Protocol</option>
                                                <option>Enterprise Expansion</option>
                                                <option>Spatial Admission</option>
                                                <option>Direct CEO Inquiry</option>
                                                <option>General Transmission</option>
                                            </select>
                                        </label>
                                    </div>
                                    <label className="block space-y-2">
                                        <span className="text-[13px] font-semibold text-ink">Message Payload</span>
                                        <textarea name="message" required rows={5} className="field resize-none" placeholder="Define your objective..." />
                                    </label>
                                    <div className="pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                                        <p className="text-[13px] text-ink-soft leading-relaxed">
                                            By initializing transmission, you agree to <br className="hidden md:block" />
                                            ApexOne sovereign encryption protocols.
                                        </p>
                                        <button type="submit" disabled={isSubmitting} className="btn-apex !px-10 disabled:opacity-60">
                                            {isSubmitting ? 'Transmitting...' : 'Initialize'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* The network */}
            <section className="tone-dark chapter">
                <div className="shell max-w-6xl">
                    <div className="grid lg:grid-cols-12 gap-10 items-end">
                        <div className="lg:col-span-7">
                            <p className="text-sm font-semibold text-[#2997ff]">Global Coordinates</p>
                            <h2 className="mt-4 text-4xl md:text-6xl font-bold tracking-[-0.045em] text-ink">
                                Seven cities. <span className="text-ink-soft">One sovereign network.</span>
                            </h2>
                        </div>
                        <address className="lg:col-span-5 not-italic text-[15px] text-ink-soft leading-relaxed lg:text-right">
                            <span className="block font-semibold text-ink">Headquarters · Akshaya Nilaya</span>
                            Ranganath Layout, Bangalore South, Karnataka, India
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Akshaya+Nilaya+Ranganath+Layout+Bangalore+South+Karnataka+India"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-link mt-2 hover:underline underline-offset-4"
                            >
                                Open in Maps ↗
                            </a>
                        </address>
                    </div>
                    <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-white/15">
                        {LOCATIONS.map((loc) => (
                            <li key={loc.id} className="py-6 border-b border-white/15">
                                <span className="block text-4xl font-bold tracking-[-0.04em] text-ink tabular-nums">
                                    <LocalTime tz={loc.tz} />
                                </span>
                                <span className="block mt-2 text-lg font-semibold text-ink">{loc.city}</span>
                                <span className="block text-[14px] text-ink-soft">{loc.role}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-10 text-[15px] text-ink-soft">
                        Prefer to explore first? <Link href="/about" className="text-link hover:underline underline-offset-4">Meet the team behind ApexOne ›</Link>
                    </p>
                </div>
            </section>
        </SiteShell>
    );
}
