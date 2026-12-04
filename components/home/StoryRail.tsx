'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

/**
 * The story's spine: a hairline reading-progress bar, plus a quiet chapter marker
 * in the lower-left corner that updates as each chapter of the landing page begins.
 */
export default function StoryRail() {
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
    const [chapter, setChapter] = useState<string | null>(null);

    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
        if (!nodes.length) return;
        const onScroll = () => {
            const probe = window.innerHeight * 0.5;
            let current: string | null = null;
            for (const n of nodes) {
                const r = n.getBoundingClientRect();
                if (r.top <= probe) current = n.dataset.chapter ?? null;
            }
            setChapter(current);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-[#0071e3]" />
            <div aria-live="polite" className="hidden md:block fixed left-6 bottom-6 z-[55] mix-blend-difference text-white pointer-events-none">
                <AnimatePresence mode="wait">
                    {chapter && (
                        <motion.p
                            key={chapter}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.01em]"
                        >
                            <span className="w-6 h-px bg-white" />
                            {chapter}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
