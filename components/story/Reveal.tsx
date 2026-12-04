'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    /** depth: how far the element travels in from (3D) */
    from?: 'below' | 'left' | 'right' | 'depth';
    as?: 'div' | 'li' | 'section' | 'article';
}

/** Scroll-triggered 3D entrance: elements tilt up out of the page as the story reaches them. */
export default function Reveal({ children, delay = 0, className, from = 'below', as = 'div' }: RevealProps) {
    const reduce = useReducedMotion();
    const initial = reduce
        ? { opacity: 0 }
        : from === 'left'
            ? { opacity: 0, x: -60, rotateY: 18 }
            : from === 'right'
                ? { opacity: 0, x: 60, rotateY: -18 }
                : from === 'depth'
                    ? { opacity: 0, scale: 0.86, z: -200 }
                    : { opacity: 0, y: 60, rotateX: 16 };

    const MotionTag = motion[as];
    return (
        <MotionTag
            className={className}
            style={{ transformPerspective: 1100 }}
            initial={initial}
            whileInView={{ opacity: 1, x: 0, y: 0, z: 0, scale: 1, rotateX: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </MotionTag>
    );
}
