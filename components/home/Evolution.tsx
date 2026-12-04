'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import ChapterHeading from '../story/ChapterHeading';

const APEX_WAY = [
    { k: 'Growth', line: 'Building self-optimizing growth engines.' },
    { k: 'Intelligence', line: 'Intelligence that alerts you.' },
    { k: 'Truth', line: 'Unified Single Source of Truth.' },
    { k: 'Metrics', line: 'Business metrics (Net Profit, LTV).' }
];

function EvolutionLine({ item, i, progress }: { item: (typeof APEX_WAY)[number]; i: number; progress: MotionValue<number> }) {
    const start = i * 0.2;
    // Each line lights up from grey to white as the reader reaches it.
    const color = useTransform(progress, [start, start + 0.18], ['#424245', '#f5f5f7']);
    const bar = useTransform(progress, [start, start + 0.18], [0, 1]);
    return (
        <div className="relative grid sm:grid-cols-[8rem_1fr] gap-2 sm:gap-8 py-7 sm:py-9 border-b border-white/10">
            <motion.span style={{ scaleX: bar }} className="absolute left-0 right-0 -bottom-px h-px origin-left bg-[#30d158]" aria-hidden />
            <span className="text-sm font-semibold text-[#86868b] sm:pt-3">{item.k}</span>
            <motion.span style={{ color }} className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.05]">
                {item.line}
            </motion.span>
        </div>
    );
}

/** Chapter IV — The Evolution: the Apex Way, line by line. */
export default function Evolution() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
    return (
        <section className="tone-dark chapter">
            <div className="shell">
                <ChapterHeading
                    chapter="IV"
                    label="The Apex Way"
                    title={<>Evolution, <span className="text-growth">not Upgrade.</span></>}
                    subtitle="How the Apex Way elevates every growth system it touches."
                />
                <div ref={ref} className="mt-20 max-w-5xl mx-auto border-t border-white/10">
                    {APEX_WAY.map((item, i) => (
                        <EvolutionLine key={item.k} item={item} i={i} progress={scrollYProgress} />
                    ))}
                </div>
            </div>
        </section>
    );
}
