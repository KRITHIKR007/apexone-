'use client';

import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';

import MotionField from './MotionField';

// Mirrors the morph windows in MotionField.
const SIGNAL_TIMELINE = { act: [0.1, 0.33, 0.56], finale: 0.9 };

const LAYERS = [
    {
        act: 'Act I · First, we protect it.',
        name: 'CIIP Enclave',
        accent: '#2997ff',
        line: 'The sovereign security perimeter. 100% client-owned IP.',
        body: 'Customer prompts, proprietary data, and fine-tuned embeddings deployed in private VPCs with air-gapped KMS encryption keys.',
        specs: ['Air-gapped KMS isolation', 'Private VPC deployment', 'Client-owned weights and data'],
    },
    {
        act: 'Act II · Then, we make it true.',
        name: 'Golden Goose',
        accent: '#ff9f0a',
        line: 'All cash flow. Highest ledger fidelity. Full ad efficiency.',
        body: 'Cross-channel reconciliation across payment processors, CRMs, and ad networks cross-checked against actual bank deposits.',
        specs: ['Deterministic attribution', 'Real-time audited P&L', 'Daily margin dispatch'],
    },
    {
        act: 'Act III · Then, it goes to work.',
        name: 'Growth OS',
        accent: '#30d158',
        line: 'Autonomous sales swarms on every revenue channel.',
        body: 'Outbound prospecting, multi-touch lead qualification, and real-time ad spend arbitrage 24/7 at instant machine speed.',
        specs: ['Autonomous SDR swarms', 'Inbound qualification', 'Live spend arbitrage'],
    },
] as const;

function Fade({ progress, range, children, className = '' }: { progress: MotionValue<number>; range: readonly number[]; children: ReactNode; className?: string }) {
    const opacity = useTransform(progress, [...range], [0, 1, 1, 0]);
    const y = useTransform(progress, [...range], [28, 0, 0, -28]);
    const blur = useTransform(progress, [...range], ['blur(6px)', 'blur(0px)', 'blur(0px)', 'blur(6px)']);
    return (
        <motion.div style={{ opacity, y, filter: blur }} className={className}>
            {children}
        </motion.div>
    );
}

/** Words that brighten in sequence as a caption is read. */
function Stagger({ progress, start, text }: { progress: MotionValue<number>; start: number; text: string }) {
    return (
        <>
            {text.split(' ').map((w, i) => (
                <StaggerWord key={i} progress={progress} at={start + i * 0.0035} word={w} />
            ))}
        </>
    );
}
function StaggerWord({ progress, at, word }: { progress: MotionValue<number>; at: number; word: string }) {
    const opacity = useTransform(progress, [at, at + 0.012], [0.15, 1]);
    return (
        <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
            {word}
        </motion.span>
    );
}

/** Scene captions sit in the same place, top-centre, and hand over to one another like film titles. */
const CAPTION = 'absolute inset-x-5 top-[12vh] md:top-[11vh] mx-auto max-w-3xl text-center';

/**
 * The ApexOne Sovereign Stack, told as one story:
 * follow a single signal — your data — as it is protected, made true, put to work,
 * and finally becomes one line: net profit.
 */
export default function CoreStory() {
    const ref = useRef<HTMLDivElement>(null);
    const [finaleLive, setFinaleLive] = useState(false);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    useMotionValueEvent(scrollYProgress, 'change', (v) => {
        const live = v > SIGNAL_TIMELINE.finale;
        if (live !== finaleLive) setFinaleLive(live);
    });

    return (
        <section id="solution" ref={ref} data-chapter="02 · The Architecture" className="tone-dark relative bg-black h-[720vh]" aria-label="The ApexOne Sovereign Stack">
            <span id="chapter-core" className="absolute top-0" />
            <div className="sticky top-0 h-[100svh] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,#0b1626_0%,#000_62%)]" />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_62%,#000_20%,transparent_100%)]"
                />

                {/* the motion graphic */}
                <MotionField progress={scrollYProgress} />

                <div className="relative z-[3] h-full">
                    {/* Prologue */}
                    <Fade progress={scrollYProgress} range={[-0.01, 0, 0.07, 0.095]} className={CAPTION}>
                        <p className="text-sm font-semibold text-[#2997ff]">The ApexOne Sovereign Stack</p>
                        <h2 className="mt-4 text-[2.4rem] leading-[1.04] md:text-6xl lg:text-7xl font-bold tracking-[-0.045em] text-[#f5f5f7]">
                            Every sovereign system begins with one signal. <span className="text-[#86868b]">Yours.</span>
                        </h2>
                        <p className="hidden md:block mt-5 text-lg text-[#86868b] leading-relaxed max-w-xl mx-auto">
                            Three platforms, engineered as one architecture. Scroll to follow your data through it.
                        </p>
                    </Fade>

                    {/* The three acts */}
                    {LAYERS.map((l, i) => {
                        const s = SIGNAL_TIMELINE.act[i];
                        return (
                            <Fade key={l.name} progress={scrollYProgress} range={[s, s + 0.03, s + 0.19, s + 0.22]} className={CAPTION}>
                                <p className="text-sm font-semibold" style={{ color: l.accent }}>
                                    {l.act}
                                </p>
                                <h3 className="mt-3 text-[2.6rem] leading-none md:text-7xl font-bold tracking-[-0.05em] text-[#f5f5f7]">{l.name}</h3>
                                <p className="mt-4 text-lg md:text-2xl font-semibold tracking-[-0.015em] text-[#f5f5f7] leading-snug">
                                    <Stagger progress={scrollYProgress} start={s + 0.03} text={l.line} />
                                </p>
                                <p className="hidden md:block mt-3 text-[15px] text-[#86868b] leading-relaxed max-w-xl mx-auto">{l.body}</p>
                                <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[12px] md:text-[13px] text-[#d2d2d7]">
                                    {l.specs.map((sp) => (
                                        <li key={sp} className="flex items-center gap-2">
                                            <span className="w-1 h-1 rounded-full" style={{ background: l.accent }} />
                                            {sp}
                                        </li>
                                    ))}
                                </ul>
                            </Fade>
                        );
                    })}

                    {/* The system, live */}
                    <Fade progress={scrollYProgress} range={[0.78, 0.81, 0.87, 0.895]} className={CAPTION}>
                        <p className="text-sm font-semibold text-[#2997ff]">The System, Live</p>
                        <h3 className="mt-3 text-[2.4rem] md:text-6xl lg:text-7xl font-bold tracking-[-0.045em] text-[#f5f5f7] leading-[1.04]">
                            Wired together. <span className="text-[#86868b]">Working 24/7.</span>
                        </h3>
                        <ol className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] md:text-[15px] text-[#86868b]">
                            {['Your data', 'CIIP Enclave', 'Golden Goose', 'Growth OS', 'Net profit'].map((step, i, arr) => (
                                <li key={step} className="flex items-center gap-3">
                                    <span className={i === 0 || i === arr.length - 1 ? 'text-[#f5f5f7] font-semibold' : ''}>{step}</span>
                                    {i < arr.length - 1 && <span className="text-[#424245]">→</span>}
                                </li>
                            ))}
                        </ol>
                    </Fade>

                    {/* Finale */}
                    <Fade progress={scrollYProgress} range={[0.9, 0.94, 1, 1.01]} className={CAPTION}>
                        <p className="text-[#86868b] text-lg font-semibold">Three platforms. One sovereign system.</p>
                        <h3 className="mt-3 text-3xl sm:text-4xl md:text-6xl font-bold tracking-[-0.045em] text-white leading-[1.05]">
                            The most powerful sovereign AI operating system ever built.¹
                        </h3>
                        <div className={`mt-8 flex items-center justify-center gap-4 ${finaleLive ? 'pointer-events-auto' : 'pointer-events-none'}`}>
                            <Link href="/services" prefetch={false} className="btn-apex !text-[15px] !py-2.5 !px-5">
                                Learn more
                            </Link>
                            <Link href="/contact" prefetch={false} className="btn-ghost !text-[15px] !py-2.5 !px-5">
                                Deploy the stack
                            </Link>
                        </div>
                    </Fade>
                    <Fade progress={scrollYProgress} range={[0.9, 0.94, 1, 1.01]} className="absolute inset-x-5 bottom-[2.5vh] text-center">
                        <p className="text-[11px] text-[#6e6e73]">
                            1. Tested on sovereign private cloud clusters. Your customer data and telemetry remain fully private and exclusively yours.
                        </p>
                    </Fade>
                </div>
            </div>
        </section>
    );
}
