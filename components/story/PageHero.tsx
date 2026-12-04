'use client';

import type { ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface PageHeroProps {
    label: string;
    title: ReactNode;
    subtitle?: ReactNode;
    children?: ReactNode;
    /** Kept for API compatibility with earlier hero variants. */
    palette?: [string, string];
    compact?: boolean;
}

const ease = [0.16, 1, 0.3, 1] as const;

/** Opening scene for every inner page: an Apple-style headline that tilts back into depth on scroll. */
export default function PageHero({ label, title, subtitle, children, compact = false }: PageHeroProps) {
    const { scrollY } = useScroll();
    const rotateX = useTransform(scrollY, [0, 600], [0, 18]);
    const y = useTransform(scrollY, [0, 600], [0, -40]);
    const opacity = useTransform(scrollY, [150, 600], [1, 0.25]);

    return (
        <section className={`tone-light relative overflow-hidden ${compact ? 'pt-36 pb-16 md:pt-44 md:pb-20' : 'min-h-[80vh] flex items-center pt-36 pb-20'}`}>
            <motion.div style={{ rotateX, y, opacity, transformPerspective: 1200, transformOrigin: '50% 100%' }} className="shell relative text-center w-full">
                <motion.span
                    className="eyebrow"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease }}
                >
                    {label}
                </motion.span>
                <motion.h1
                    className="mt-5 text-[2.7rem] leading-[1.03] sm:text-6xl md:text-7xl lg:text-[5.75rem] font-bold tracking-[-0.045em] text-ink max-w-5xl mx-auto"
                    style={{ transformPerspective: 900, transformOrigin: '50% 100%' }}
                    initial={{ opacity: 0, y: 40, rotateX: -45 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 1.2, delay: 0.1, ease }}
                >
                    {title}
                </motion.h1>
                {subtitle && (
                    <motion.p
                        className="mt-7 text-lg sm:text-xl md:text-2xl text-ink-soft max-w-3xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.35, ease }}
                    >
                        {subtitle}
                    </motion.p>
                )}
                {children && (
                    <motion.div
                        className="mt-10"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease }}
                    >
                        {children}
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}
