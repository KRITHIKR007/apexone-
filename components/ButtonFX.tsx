'use client';

import { useEffect } from 'react';

const SELECTOR = '.btn-apex, .btn-ghost, .btn-ink, .btn-outline, .apple-btn-blue';
/** How far (px) a button leans toward the cursor. */
const PULL = 6;

/**
 * One delegated controller that brings every pill button on the site to life:
 * a magnetic lean toward the cursor, a light that follows the pointer,
 * a fill that wipes in from the entry point, and a ripple on press.
 * Driven entirely through CSS variables, so the buttons stay plain links.
 */
export default function ButtonFX() {
    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const fine = window.matchMedia('(pointer: fine)').matches;
        let active: HTMLElement | null = null;

        const release = (el: HTMLElement) => {
            el.style.setProperty('--tx', '0px');
            el.style.setProperty('--ty', '0px');
        };

        const onMove = (e: PointerEvent) => {
            const el = (e.target as Element | null)?.closest<HTMLElement>(SELECTOR) ?? null;
            if (active && active !== el) release(active);
            if (!el) {
                active = null;
                return;
            }
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            if (active !== el) {
                // remember where the cursor came in, so the fill grows from there
                el.style.setProperty('--ex', `${x}px`);
                el.style.setProperty('--ey', `${y}px`);
                active = el;
            }
            el.style.setProperty('--mx', `${x}px`);
            el.style.setProperty('--my', `${y}px`);
            if (fine && !reduce) {
                const dx = (x / r.width - 0.5) * 2;
                const dy = (y / r.height - 0.5) * 2;
                el.style.setProperty('--tx', `${(dx * PULL).toFixed(2)}px`);
                el.style.setProperty('--ty', `${(dy * PULL * 0.6).toFixed(2)}px`);
            }
        };

        const onLeaveWindow = () => {
            if (active) release(active);
            active = null;
        };

        const onDown = (e: PointerEvent) => {
            if (reduce) return;
            const el = (e.target as Element | null)?.closest<HTMLElement>(SELECTOR);
            if (!el) return;
            const r = el.getBoundingClientRect();
            const dot = document.createElement('span');
            dot.className = 'btn-ripple';
            dot.style.left = `${e.clientX - r.left}px`;
            dot.style.top = `${e.clientY - r.top}px`;
            // big enough to cover the button from any starting point
            dot.style.setProperty('--rs', String(Math.ceil((Math.hypot(r.width, r.height) * 2) / 12)));
            el.appendChild(dot);
            dot.addEventListener('animationend', () => dot.remove(), { once: true });
        };

        document.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('pointerdown', onDown, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeaveWindow);
        return () => {
            document.removeEventListener('pointermove', onMove);
            document.removeEventListener('pointerdown', onDown);
            document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
        };
    }, []);

    return null;
}
