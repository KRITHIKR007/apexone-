'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';

const STEPS = [
    {
        n: '1',
        title: 'Integration & Ingestion',
        desc: 'Connect Golden Goose to your Ads Managers, payment processors (Stripe/Razorpay), and CRMs.',
        tags: ['API Connection', 'Data Cleaning'],
    },
    {
        n: '2',
        title: 'The Intelligence Layer',
        desc: 'Our models begin training on your historical data to establish baselines for CPA, LTV, and Churn.',
        tags: ['LTV Modeling', 'Anomaly Detection'],
    },
    {
        n: '3',
        title: 'Autonomous Growth',
        desc: 'You receive daily "Scale" signals. Winning ads are scaled, budget flows to what performs, and revenue becomes predictable.',
        tags: ['Profit Optimized'],
    },
];

function Step({ step, i, progress }: { step: (typeof STEPS)[number]; i: number; progress: MotionValue<number> }) {
    const start = i / STEPS.length;
    const opacity = useTransform(progress, [start - 0.15, start + 0.05], [0.25, 1]);
    return (
        <motion.li style={{ opacity }} className="grid grid-cols-[3.5rem_1fr] gap-4 py-10 border-t border-line">
            <span className="text-5xl font-bold tracking-tight text-ink tabular-nums leading-none">{step.n}</span>
            <div>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-3 text-[17px] text-ink-soft leading-relaxed max-w-xl">{step.desc}</p>
                <p className="mt-4 text-sm text-ink-soft">{step.tags.join(' · ')}</p>
            </div>
        </motion.li>
    );
}

/** How it works: three steps that light up in sequence beside a pinned title. */
export default function Method() {
    const ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 50%'] });
    return (
        <section id="how-it-works" className="tone-grey chapter">
            <div className="shell grid lg:grid-cols-12 gap-12 lg:gap-16">
                <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
                    <ChapterHeading
                        label="How It Works"
                        align="left"
                        title={<>From Data to<br /><span className="text-ink-soft">Clarity.</span></>}
                        subtitle="Every partnership comes with hands-on engineering. We deploy our team to integrate ApexOne into your ecosystem, tailored to your unique stack."
                    />
                    <Reveal className="mt-8">
                        <a href="#audit" className="btn-apex">Start the Process</a>
                    </Reveal>
                </div>
                <ol ref={ref} className="lg:col-span-7 border-b border-line">
                    {STEPS.map((s, i) => (
                        <Step key={s.n} step={s} i={i} progress={scrollYProgress} />
                    ))}
                </ol>
            </div>
        </section>
    );
}
