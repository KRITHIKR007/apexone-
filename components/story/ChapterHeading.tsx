import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface ChapterHeadingProps {
    /** Kept for API compatibility; chapters read through their eyebrow label. */
    chapter?: string;
    label: string;
    title: ReactNode;
    subtitle?: ReactNode;
    align?: 'left' | 'center';
    className?: string;
}

/** The title card at the opening of every story chapter (Apple-style lockup). */
export default function ChapterHeading({ label, title, subtitle, align = 'center', className = '' }: ChapterHeadingProps) {
    const centered = align === 'center';
    return (
        <Reveal className={`${centered ? 'text-center mx-auto' : ''} max-w-4xl ${className}`}>
            <span className="eyebrow">{label}</span>
            <h2 className="mt-5 text-[2.6rem] leading-[1.04] sm:text-6xl md:text-7xl font-bold tracking-[-0.04em] text-ink">{title}</h2>
            {subtitle && (
                <p className={`mt-6 text-lg md:text-xl text-ink-soft leading-relaxed ${centered ? 'mx-auto' : ''} max-w-2xl`}>
                    {subtitle}
                </p>
            )}
        </Reveal>
    );
}
