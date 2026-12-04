'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SiteShell from '@/components/story/SiteShell';
import PageHero from '@/components/story/PageHero';
import Reveal from '@/components/story/Reveal';

const CASE_STUDIES = [
    {
        title: 'Scaling Omnichannel D2C to 312% YoY Net Profit',
        client: 'D2C Health & Wellness Brand',
        vertical: 'E-Commerce',
        region: 'India / APAC',
        metrics: [
            { label: 'Net Profit Growth', value: '+312%' },
            { label: 'CAC Compression', value: '-34%' },
            { label: 'Agencies Unified', value: '5 into 1' }
        ],
        challenge: 'Five specialist agencies (creative, media buying, SEO, CRM, analytics) were ready to be orchestrated under one source of truth for attribution and unit economics.',
        solution: 'Deployed Golden Goose unified data pipeline across Shopify, Meta Ads, Google Ads, and ICICI/Razorpay payment webhooks. Activated automated budget arbitrageur swarms.',
        quote: 'ApexOne unified our five agencies into one clear dashboard, and the profit jump was immediate — we saw it in the first 30 days.',
        author: 'Rohan M.',
        role: 'Founder & CEO'
    },
    {
        title: 'Compressing B2B SaaS CAC by 40% with Autonomous Prospecting Agents',
        client: 'Enterprise Workflow SaaS',
        vertical: 'B2B SaaS',
        region: 'North America / Global',
        metrics: [
            { label: 'CAC Reduction', value: '-40%' },
            { label: 'Enterprise Pipeline', value: '$4.8M' },
            { label: 'Human SDR Headcount Added', value: '0' }
        ],
        challenge: 'A growing SDR motion was ready for hyper-personalized copy and instant follow-up at enterprise scale.',
        solution: 'Installed Growth OS multi-agent outbound fabric. Agents conduct real-time deep RAG research on prospect 10-K filings, hiring updates, and tech stacks before generating hyper-personalized outreach.',
        quote: 'The automated outbound agents transformed our motion. Our sales team now focuses on closing, pipeline quality went up, and acquisition cost came down.',
        author: 'James T.',
        role: 'Chief Revenue Officer'
    },
    {
        title: '6.4x ROAS Performance for Multi-Brand Media Agency',
        client: 'Performance Agency Partner',
        vertical: 'Agency / Media',
        region: 'Southeast Asia',
        metrics: [
            { label: 'Average ROAS', value: '6.4x' },
            { label: 'Decision Latency', value: '<1 min' },
            { label: 'Ad Spend Recaptured', value: '$180K/mo' }
        ],
        challenge: '120 ad accounts called for round-the-clock monitoring to keep every creative and audience performing at its peak.',
        solution: 'Embedded Golden Goose sub-second bid optimization algorithms. Budgets shift automatically to winning ad sets within 15 minutes of a margin signal.',
        quote: 'I now spend my time on strategy. The Golden Goose dashboard gives me a single number every morning — profit. That is all I need.',
        author: 'Priya S.',
        role: 'Marketing Director'
    },
    {
        title: '90% Automated Ticket Resolution for Cross-Border Logistics',
        client: 'Global Freight & Supply Chain Fleet',
        vertical: 'Logistics',
        region: 'India / Middle East',
        metrics: [
            { label: 'Support Automated', value: '90%' },
            { label: 'Resolution Time', value: '2.4s' },
            { label: 'PII Protected', value: '100%' }
        ],
        challenge: 'Over 40,000 shipment inquiries per week called for instant, always-on answers to delight customers and win more shipping contracts.',
        solution: 'Implemented a CIIP-secured Tier-1 Autonomous Support layer with deep ERP integration, letting customers query container customs status instantly and autonomously.',
        quote: 'The speed is astonishing. Our customer satisfaction ratings jumped from 3.2 to 4.9 in eight weeks.',
        author: 'Vikram K.',
        role: 'VP Operations'
    }
];

const VERTICALS = ['All', 'E-Commerce', 'B2B SaaS', 'Agency / Media', 'Logistics'];

export default function CustomersClient() {
    const [selectedVertical, setSelectedVertical] = useState('All');
    const filtered = selectedVertical === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.vertical === selectedVertical);

    return (
        <SiteShell>
            <PageHero
                label="Client Outcomes"
                palette={['#34d399', '#22d3ee']}
                compact
                title={<>Words are welcome.<br /><span className="text-growth">Inspect The P&L.</span></>}
                subtitle="See how enterprises, hyper-growth startups, and sovereign brands deploy the ApexOne AI Operating System to multiply net profit while holding headcount flat."
            >
                <div className="flex flex-wrap justify-center gap-x-7 gap-y-2" role="tablist" aria-label="Filter by vertical">
                    {VERTICALS.map((v) => (
                        <button
                            key={v}
                            role="tab"
                            aria-selected={selectedVertical === v}
                            onClick={() => setSelectedVertical(v)}
                            className={`relative py-2 text-[15px] transition-colors ${selectedVertical === v ? 'text-ink font-semibold' : 'text-ink-soft hover:text-ink'}`}
                        >
                            {v}
                            {selectedVertical === v && <motion.span layoutId="vertical-underline" className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-ink" />}
                        </button>
                    ))}
                </div>
            </PageHero>

            {/* Case files */}
            <section className="tone-light pt-10 pb-28">
                <div className="shell max-w-6xl">
                    <AnimatePresence mode="popLayout" initial={false}>
                        {filtered.map((cs) => (
                            <motion.article
                                key={cs.title}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="grid lg:grid-cols-12 gap-8 lg:gap-12 py-16 border-t border-line first:border-t-2 first:border-ink"
                            >
                                <header className="lg:col-span-3 text-[15px] leading-relaxed">
                                    <p className="text-ink-soft">Case {String(CASE_STUDIES.indexOf(cs) + 1).padStart(2, '0')}</p>
                                    <p className="mt-3 font-semibold text-ink">{cs.client}</p>
                                    <p className="text-ink-soft">{cs.vertical}</p>
                                    <p className="text-ink-soft">{cs.region}</p>
                                </header>

                                <div className="lg:col-span-9">
                                    <h2 className="text-3xl sm:text-[2.6rem] leading-[1.08] font-bold tracking-[-0.035em] text-ink max-w-3xl">{cs.title}</h2>

                                    <dl className="mt-10 grid grid-cols-3 border-y border-line divide-x divide-line">
                                        {cs.metrics.map((m) => (
                                            <div key={m.label} className="py-6 px-4 first:pl-0">
                                                <dd className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-ink tabular-nums">{m.value}</dd>
                                                <dt className="mt-2 text-[13px] sm:text-sm text-ink-soft">{m.label}</dt>
                                            </div>
                                        ))}
                                    </dl>

                                    <div className="mt-10 grid md:grid-cols-2 gap-8 md:gap-12">
                                        <div>
                                            <h3 className="text-sm font-semibold text-ink">The Starting Point</h3>
                                            <p className="mt-3 text-[15px] text-ink-soft leading-relaxed">{cs.challenge}</p>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-link">The Apex Architecture</h3>
                                            <p className="mt-3 text-[15px] text-ink-soft leading-relaxed">{cs.solution}</p>
                                        </div>
                                    </div>

                                    <figure className="mt-12 grid md:grid-cols-[1fr_auto] gap-6 md:items-end">
                                        <blockquote className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-ink leading-snug max-w-3xl">“{cs.quote}”</blockquote>
                                        <figcaption className="flex items-center gap-6 shrink-0">
                                            <span className="text-[15px]">
                                                <span className="block font-semibold text-ink">{cs.author}</span>
                                                <span className="block text-ink-soft">{cs.role}</span>
                                            </span>
                                            <Link href="/contact" prefetch={false} className="link-arrow text-[15px]">
                                                Replicate Results <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </figcaption>
                                    </figure>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>
            </section>

            <section className="tone-dark chapter">
                <div className="shell text-center max-w-3xl">
                    <Reveal>
                        <span className="eyebrow justify-center">Your Story Next</span>
                        <h2 className="mt-6 text-4xl sm:text-6xl font-semibold text-ink">
                            Ready to Engineer <span className="text-duo">Your Next Chapter?</span>
                        </h2>
                        <p className="mt-6 text-lg text-mist">
                            We begin every prospective partnership with an exhaustive revenue and attribution audit.
                        </p>
                        <p className="mt-2 text-lg font-semibold text-ink">Complimentary. Insight-first. Pure math.</p>
                        <Link href="/contact" prefetch={false} className="btn-apex mt-10">
                            Schedule Sovereign Architecture Audit <ArrowRight className="w-4 h-4" />
                        </Link>
                    </Reveal>
                </div>
            </section>
        </SiteShell>
    );
}
