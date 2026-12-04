'use client';

import { useId, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';

const spring = { type: 'spring', stiffness: 260, damping: 26 } as const;

type Theme = 'light' | 'dark';

/** Applies a theme to <html> and remembers it. The inline script in layout.tsx applies it before first paint. */
export function applyTheme(theme: Theme) {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
    try {
        localStorage.setItem('apex-theme', theme);
    } catch {
        /* storage unavailable */
    }
}

const readTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const subscribe = (onChange: () => void) => {
    const mo = new MutationObserver(onChange);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
};

/** A sun that eclipses into a crescent moon. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
    const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => 'light');

    const dark = theme === 'dark';
    const maskId = `eclipse-${useId().replace(/:/g, '')}`;

    const toggle = () => {
        const next: Theme = dark ? 'light' : 'dark';
        const swap = () => applyTheme(next);
        // cross-fade the whole page where the browser supports view transitions
        const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
        if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(swap);
        else swap();
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={dark ? 'Switch to light appearance' : 'Switch to dark appearance'}
            aria-pressed={dark}
            className={`theme-toggle group relative grid place-items-center w-7 h-7 rounded-full text-ink hover:bg-canvas-alt transition-colors ${className}`}
        >
            <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] overflow-visible" aria-hidden="true">
                <mask id={maskId}>
                    <rect x="-4" y="-4" width="32" height="32" fill="#fff" />
                    <motion.circle r="7" fill="#000" initial={false} animate={{ cx: dark ? 16 : 30, cy: dark ? 7 : -6 }} transition={spring} />
                </mask>
                <motion.circle cx="12" cy="12" fill="currentColor" mask={`url(#${maskId})`} initial={false} animate={{ r: dark ? 8.5 : 5 }} transition={spring} />
                <g
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="origin-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ opacity: dark ? 0 : 1, transform: dark ? 'rotate(-45deg) scale(0.6)' : 'rotate(0) scale(1)', transformBox: 'fill-box' }}
                >
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                        <line key={a} x1="12" y1="1.8" x2="12" y2="3.6" transform={`rotate(${a} 12 12)`} />
                    ))}
                </g>
            </svg>
        </button>
    );
}
