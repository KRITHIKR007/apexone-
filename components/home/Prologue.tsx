'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import RippleField from './RippleField';

const firstLine = ['The', 'Cognitive', 'Engine', 'for'];
const ease = [0.16, 1, 0.3, 1] as const;

/** Prologue — the original ApexOne hero, now tilting back into depth as the story begins. */
export default function Prologue() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 800], [0, -80]);
    const rotateX = useTransform(scrollY, [0, 800], [0, 22]);
    const scale = useTransform(scrollY, [0, 800], [1, 0.9]);
    const opacity = useTransform(scrollY, [200, 750], [1, 0.15]);

    return (
        <section id="hero" className="tone-light relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-32 pb-16 px-4">
            <RippleField className="[mask-image:radial-gradient(ellipse_75%_70%_at_50%_48%,#000_25%,transparent_100%)]" />
            <motion.div
                style={{ y, rotateX, scale, opacity, transformPerspective: 1400, transformOrigin: '50% 100%' }}
                className="container relative mx-auto"
            >
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[8rem] font-bold tracking-tighter text-ink leading-[1.05] md:leading-[0.9] mb-6 md:mb-8 w-full flex flex-col items-center md:items-start">
                        <span className="text-center md:text-left">
                            {firstLine.map((w, i) => (
                                <motion.span
                                    key={w}
                                    className="inline-block mr-[0.2em] last:mr-0"
                                    initial={{ opacity: 0, y: 50, rotateX: -80 }}
                                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                    transition={{ duration: 1.1, delay: 0.1 + i * 0.08, ease }}
                                    style={{ transformPerspective: 700, transformOrigin: '50% 100%' }}
                                >
                                    {w}
                                </motion.span>
                            ))}
                        </span>
                        <motion.span
                            className="text-duo block md:pl-48 text-center md:text-left pb-2"
                            initial={{ opacity: 0, y: 50, rotateX: -60 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ duration: 1.3, delay: 0.5, ease }}
                            style={{ transformPerspective: 900, transformOrigin: '50% 100%' }}
                        >
                            Global Enterprise.
                        </motion.span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.9, ease }}
                        className="max-w-3xl text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-ink-soft mb-8 px-4 md:px-0"
                    >
                        Predict revenue, automate execution, and scale net profit with proprietary AI.
                        <span className="text-ink font-medium"> Zero headcount added.</span>
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.1, ease }}
                        className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-4 md:px-0"
                    >
                        <Link href="/contact" prefetch={false} className="btn-ink w-full sm:w-auto !px-10 !py-4 !text-lg">
                            Partner With Us
                            <span className="btn-arrow" aria-hidden="true">→</span>
                        </Link>
                        <Link href="/services" prefetch={false} className="btn-outline w-full sm:w-auto !px-10 !py-4 !text-lg">
                            Explore Services
                        </Link>
                    </motion.div>
                </div>
            </motion.div>

            <motion.a
                href="#chapter-core"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-soft hover:text-ink transition-colors"
                aria-label="Scroll to the ApexOne Core"
            >
                <span className="text-xs font-medium">Scroll to begin</span>
                <motion.svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                >
                    <path d="M6 9l6 6 6-6" />
                </motion.svg>
            </motion.a>
        </section>
    );
}
