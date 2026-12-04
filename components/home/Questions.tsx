'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import ChapterHeading from '../story/ChapterHeading';
import { SFPlus } from '../SFIcons';

const FAQS = [
    {
        q: 'Is ApexOne a software tool or an agency?',
        a: 'We are a Hybrid. ApexOne combines the best of both worlds: the proprietary "Growth OS" software AND the engineering team to install and manage it for you, so strategy and technology move as one.'
    },
    {
        q: 'Does this replace my marketing team?',
        a: 'We "supercharge" your team. We give your Head of Marketing the data they need and automate the manual tasks (reporting, bid management) so they can focus on creative strategy.'
    },
    {
        q: 'What is the "Audit" process?',
        a: 'Before we partner, we perform a deep-dive audit of your current ad accounts, tracking setup, and sales pipeline. We identify exactly where your margin can grow. This audit is complimentary for qualified companies.'
    },
    {
        q: 'How fast can we deploy?',
        a: 'Our average integration time is 14 days. This includes connecting all data sources, training the Golden Goose models, and setting up your executive dashboards.'
    },
    {
        q: 'How does your commercial model work?',
        a: 'We operate on a hybrid engagement model: A flat-fee infrastructure build, followed by a performance-based maintenance license aligned directly with your profit growth.'
    }
];

/** Chapter X — Questions: everything you need to know. */
export default function Questions() {
    const [open, setOpen] = useState<number | null>(0);
    return (
        <section id="faq" className="tone-light chapter">
            <div className="shell grid lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                    <ChapterHeading
                        label="Questions"
                        align="left"
                        title="Questions?"
                        subtitle="Everything you need to know about the product and billing."
                    />
                    <Link href="/contact" className="link-arrow mt-6">More questions? Talk with our team ›</Link>
                </div>
                <div className="lg:col-span-8 border-t border-line">
                    {FAQS.map((f, i) => {
                        const isOpen = open === i;
                        return (
                            <div key={f.q} className="border-b border-line">
                                <button
                                    type="button"
                                    onClick={() => setOpen(isOpen ? null : i)}
                                    aria-expanded={isOpen}
                                    className="w-full text-left py-7 flex items-start gap-6"
                                >
                                    <span className="flex-1 text-xl sm:text-2xl font-semibold tracking-tight text-ink">{f.q}</span>
                                    <span className={`mt-1 text-ink-soft transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                                        <SFPlus className="w-5 h-5" />
                                    </span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-8 pr-12 text-[17px] text-ink-soft leading-relaxed max-w-3xl">{f.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
