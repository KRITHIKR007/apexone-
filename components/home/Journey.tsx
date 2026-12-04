'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';

const PHASES = [
    {
        days: 'Day 1–30',
        title: 'Ingestion & Forensic Audit',
        description: 'Complete data lakehouse setup and multi-touch reconciliation across payment processors, CRM, and ad platforms.',
        deliverables: ['PostgreSQL or Snowflake pipeline live', 'Forensic margin baseline calculated', 'Attribution opportunities surfaced and quantified'],
    },
    {
        days: 'Day 31–60',
        title: 'Sovereign Enclave & Swarms',
        description: 'Installation of the CIIP air-gapped security perimeter and first live deployment of autonomous outbound sales swarms.',
        deliverables: ['CIIP air-gapped KMS isolation active', 'Automated daily P&L dispatch loop', '24/7 Outbound prospecting neural swarm'],
    },
    {
        days: 'Day 61–90+',
        title: 'Continuous Autonomous Scale',
        description: 'Real-time unit economics feedback loops actively managing budget arbitrage and customer retention with zero headcount added.',
        deliverables: ['Audited net EBITDA expansion engine', 'Sub-minute ad spend optimization', 'Full executive board P&L visibility'],
    },
];

const TICKS = Array.from({ length: 91 }, (_, i) => i);

/** 90 days, measured on a ruler that fills as you read. */
export default function Journey() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
    const fill = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
    const day = useTransform(fill, (v) => `Day ${Math.round(Math.min(1, Math.max(0, v)) * 90)}`);

    return (
        <section id="journey" className="tone-dark chapter">
            <div className="shell">
                <ChapterHeading
                    label="Deployment Timeline"
                    title="What to Expect in 90 Days."
                    subtitle="We deploy sovereign infrastructure with mathematical milestones, so every phase ends in something you can see, measure and own."
                />

                <div ref={ref} className="mt-20">
                    {/* The 90-day ruler */}
                    <div className="relative" aria-hidden="true">
                        <div className="flex items-end justify-between h-10">
                            {TICKS.map((t) => (
                                <span
                                    key={t}
                                    className="w-px bg-white/15"
                                    style={{ height: t % 30 === 0 ? 40 : t % 10 === 0 ? 20 : 10 }}
                                />
                            ))}
                        </div>
                        <div className="relative h-[2px] bg-white/10 mt-2">
                            <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-[#2997ff]" />
                        </div>
                        <div className="mt-3 flex justify-between text-xs text-[#6e6e73] tabular-nums">
                            <span>Day 0</span>
                            <motion.span className="text-[#2997ff] font-semibold">{day}</motion.span>
                            <span>Day 90</span>
                        </div>
                    </div>

                    <div className="mt-14 grid md:grid-cols-3 gap-x-10 gap-y-14">
                        {PHASES.map((p, i) => (
                            <Reveal key={p.days} delay={i * 0.12}>
                                <p className="text-sm font-semibold text-[#2997ff] tabular-nums">{p.days}</p>
                                <h3 className="mt-2 text-2xl md:text-[1.7rem] font-semibold tracking-tight text-white">{p.title}</h3>
                                <p className="mt-3 text-[15px] text-[#a1a1a6] leading-relaxed">{p.description}</p>
                                <ul className="mt-6 border-t border-white/10">
                                    {p.deliverables.map((d) => (
                                        <li key={d} className="py-3 border-b border-white/10 text-[15px] text-[#e8e8ed] flex gap-3">
                                            <svg viewBox="0 0 16 16" className="w-4 h-4 mt-[3px] shrink-0 text-[#2997ff]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                                <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            {d}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        ))}
                    </div>
                </div>

                <Reveal className="text-center mt-20">
                    <Link href="/contact" prefetch={false} className="btn-apex">Schedule 90-Day Implementation Audit</Link>
                </Reveal>
            </div>
        </section>
    );
}
