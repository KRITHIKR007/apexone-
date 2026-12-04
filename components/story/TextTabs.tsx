'use client';

import { motion } from 'framer-motion';

interface TextTabsProps {
    options: readonly string[];
    value: string;
    onChange: (value: string) => void;
    label: string;
    /** unique id so several tab rows on one page animate their own underline */
    id: string;
    className?: string;
}

/** Plain-text filter tabs with a sliding underline (no pills). */
export default function TextTabs({ options, value, onChange, label, id, className = '' }: TextTabsProps) {
    return (
        <div className={`flex flex-wrap gap-x-7 gap-y-2 ${className}`} role="tablist" aria-label={label}>
            {options.map((o) => {
                const active = value === o;
                return (
                    <button
                        key={o}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(o)}
                        className={`relative py-2 text-[15px] transition-colors ${active ? 'text-ink font-semibold' : 'text-ink-soft hover:text-ink'}`}
                    >
                        {o}
                        {active && <motion.span layoutId={`tabs-${id}`} className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-ink" />}
                    </button>
                );
            })}
        </div>
    );
}
