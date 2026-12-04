'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface ChapterOpenerProps {
    number: string;
    title: string;
    /** The chapter's opening statement. Words light up as the reader scrolls through it. */
    statement: string;
    /** Words to render in the accent colour once lit. */
    emphasis?: string[];
    tone?: 'light' | 'dark';
    accent?: string;
}

function Word({ word, progress, range, accent }: { word: string; progress: MotionValue<number>; range: [number, number]; accent?: string }) {
    // words read in by opacity, so they follow the page ink in light and dark appearance
    const opacity = useTransform(progress, range, [0.16, 1]);
    return (
        <motion.span style={{ opacity, color: accent }} className="inline">
            {word}{' '}
        </motion.span>
    );
}

/**
 * A chapter title card for the landing-page story.
 * The section pins for a moment while its statement is "read" into view word by word,
 * and a thin chapter rule draws across the top.
 */
export default function ChapterOpener({ number, title, statement, emphasis = [], tone = 'light', accent = '#0071e3' }: ChapterOpenerProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    const rule = useTransform(scrollYProgress, [0, 0.35], ['0%', '100%']);
    const headY = useTransform(scrollYProgress, [0, 0.3], [40, 0]);
    const headOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
    const words = statement.split(' ');
    const emph = new Set(emphasis.map((e) => e.toLowerCase()));

    return (
        <section
            ref={ref}
            data-chapter={`${number} · ${title}`}
            className={`${tone === 'dark' ? 'tone-dark bg-black' : 'tone-light'} relative h-[165vh]`}
        >
            <div className="sticky top-0 h-[100svh] flex items-center">
                <div className="shell max-w-6xl w-full">
                    <motion.div style={{ y: headY, opacity: headOpacity }} className="flex items-baseline gap-5">
                        <span className="text-[13px] font-semibold tabular-nums" style={{ color: accent }}>
                            Chapter {number}
                        </span>
                        <span className="text-[13px] font-semibold text-ink-soft">{title}</span>
                    </motion.div>
                    <div className="relative mt-5 h-px bg-line overflow-hidden">
                        <motion.div style={{ width: rule, background: accent }} className="absolute inset-y-0 left-0" />
                    </div>
                    <p className="mt-12 text-[2.1rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[4.4rem] font-bold tracking-[-0.045em] max-w-5xl text-ink">
                        {words.map((w, i) => {
                            const start = 0.12 + (i / words.length) * 0.6;
                            const key = w.replace(/[^\w%+.-]/g, '').replace(/\.$/, '').toLowerCase();
                            return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 0.08]} accent={emph.has(key) ? accent : undefined} />;
                        })}
                    </p>
                </div>
            </div>
        </section>
    );
}
