'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import SiteShell from '@/components/story/SiteShell';
import PageHero from '@/components/story/PageHero';
import ChapterHeading from '@/components/story/ChapterHeading';
import Reveal from '@/components/story/Reveal';
import { SFArrowRight, SFChevronRight } from '@/components/SFIcons';

interface Product {
    id: string;
    name: string;
    label: string;
    color: string;
    title: string;
    desc: string;
    cta: string;
    secondary: { label: string; href: string };
    image: string;
    alt: string;
    caption: string;
    highlights?: { k: string; v: string }[];
}

const PRODUCTS: Product[] = [
    {
        id: 'growth-os',
        name: 'Growth OS',
        label: 'Autonomous Pipeline',
        color: '#30d158',
        title: 'Autonomous sales swarms on every revenue channel.',
        desc: 'Outbound prospecting, multi-touch lead qualification, and real-time ad spend arbitrage 24/7 at instant machine speed.',
        cta: 'Scope Deployment',
        secondary: { label: 'Platform Telemetry', href: '#growth-os' },
        image: '/services/growth-os.png',
        alt: 'Growth OS Autonomous Sales Pipeline',
        caption: 'Autonomous pipeline'
    },
    {
        id: 'golden-goose',
        name: 'Golden Goose',
        label: 'Deterministic Attribution',
        color: '#ff9f0a',
        title: 'All cash flow. Highest ledger fidelity. Full ad efficiency.',
        desc: 'Cross-channel reconciliation across payment processors, CRMs, and ad networks cross-checked against actual bank deposits.',
        cta: 'Audit Revenue Growth',
        secondary: { label: 'Attribution Model', href: '#golden-goose' },
        image: '/services/golden-goose.png',
        alt: 'Golden Goose Deterministic Attribution',
        caption: 'Deterministic attribution'
    },
    {
        id: 'ciip',
        name: 'CIIP Enclave',
        label: 'Sovereign Privacy',
        color: '#0071e3',
        title: 'The sovereign security perimeter. 100% client-owned IP.',
        desc: 'Customer prompts, proprietary data, and fine-tuned embeddings deployed in private VPCs with air-gapped KMS encryption keys.',
        cta: 'Inspect Enclave Security',
        secondary: { label: 'Enclave Architecture', href: '#ciip' },
        image: '/services/ciip.png',
        alt: 'CIIP Sovereign Cybersecurity Architecture',
        caption: 'Sovereign privacy'
    },
    {
        id: 'enterprise-os',
        name: 'Enterprise OS',
        label: 'Enterprise Stack',
        color: '#bf5af2',
        title: 'From Sales to ERP Reconciliation, unified cognitive leverage.',
        desc: 'Full-stack cognitive infrastructure connecting databases, payment gateways, and enterprise CRMs with mathematical reliability.',
        cta: 'Partner With Us',
        secondary: { label: 'Integration Matrix', href: '#enterprise-os' },
        image: '/services/enterprise-os.png',
        alt: 'Enterprise OS Infrastructure',
        caption: 'Enterprise stack'
    },
    {
        id: 'apex-edu',
        name: 'Apex.EDU',
        label: 'Academic Enclave',
        color: '#30d158',
        title: 'Cognitive operating system for higher education.',
        desc: 'Millions of academic data points, automated syllabus alignment, and autonomous research synthesis for modern universities.',
        cta: 'Scope Academic Enclave',
        secondary: { label: 'Explore Sovereign Bundle', href: '#bundle' },
        image: '/services/apex-edu.png',
        alt: 'Apex.EDU Academic Enclave',
        caption: 'Academic enclave',
        highlights: [
            { k: 'CURRICULUM MAPPING', v: 'Autonomous Syllabus Compliance' },
            { k: 'STUDENT OUTCOMES', v: 'Predictive Retention & Career Readiness' },
            { k: 'RESEARCH COMPLIANCE', v: 'Air-Gapped Academic Data Isolation' }
        ]
    }
];

const TIERS = [
    { tier: 'Tier 01', name: 'Single Platform', desc: 'Growth OS or Golden Goose deployed on managed tenant architecture.', time: '14–21 Days Turnkey' },
    { tier: 'Tier 02 (Recommended)', name: 'Sovereign Bundle', desc: 'All 3 platforms unified inside dedicated private customer VPC with 90-Day Guarantee.¹', time: '30 Days Full Turnkey', featured: true },
    { tier: 'Tier 03', name: 'Enterprise Enclave', desc: 'Air-gapped sovereign cloud with custom foundation weights and dedicated SLA.', time: 'Custom Engineering Sprint' }
];

function ProductChapter({ p, index }: { p: Product; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
    const flip = index % 2 === 1;
    // The product frame opens like a shutter as the chapter arrives.
    const clip = useTransform(scrollYProgress, [0, 1], ['inset(18% 12% 18% 12% round 28px)', 'inset(0% 0% 0% 0% round 20px)']);
    const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

    return (
        <section id={p.id} className={`${index % 2 ? 'tone-light' : 'tone-grey'} chapter scroll-mt-20`}>
            <div className="shell grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                    <Reveal>
                        <p className="text-sm font-semibold" style={{ color: p.color }}>
                            {String(index + 1).padStart(2, '0')} · {p.label}
                        </p>
                        <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-ink">{p.title}</h2>
                        <p className="mt-5 text-lg text-ink-soft leading-relaxed">{p.desc}</p>
                        {p.highlights && (
                            <dl className="mt-8 border-t border-line">
                                {p.highlights.map((h) => (
                                    <div key={h.k} className="grid grid-cols-[9rem_1fr] gap-4 py-3.5 border-b border-line text-[15px]">
                                        <dt className="text-ink-soft capitalize">{h.k.toLowerCase()}</dt>
                                        <dd className="font-semibold text-ink">{h.v}</dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                        <div className="mt-9 flex flex-wrap items-center gap-6">
                            <Link href="/contact" prefetch={false} className="btn-apex">{p.cta}</Link>
                            <a href={p.secondary.href} className="link-arrow text-[15px]">
                                {p.secondary.label} <SFChevronRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </Reveal>
                </div>

                <figure ref={ref} className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                    <motion.div style={{ clipPath: clip }} className="relative aspect-[16/10] overflow-hidden bg-card">
                        <motion.div style={{ scale }} className="absolute inset-0">
                            <Image src={p.image} alt={p.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 700px" />
                        </motion.div>
                    </motion.div>
                    <figcaption className="mt-4 flex items-center justify-between text-[13px] text-ink-soft">
                        <span className="font-semibold text-ink">{p.name}</span>
                        <span>{p.caption}</span>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}

export default function ServicesClient() {
    return (
        <SiteShell>
            <PageHero
                label="ApexOne Ecosystem"
                palette={['#22d3ee', '#4f8cff']}
                title={<>Meet the A-list of<br /><span className="text-duo">enterprise intelligence.</span></>}
                subtitle="Proprietary neural architectures, deterministic financial attribution, and air-gapped sovereign security. Engineered to scale net margin with lean, focused teams."
            >
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link href="/contact" prefetch={false} className="btn-apex w-full sm:w-auto">
                        Scope Sovereign Deployment <SFArrowRight className="w-4 h-4" />
                    </Link>
                    <a href="#bundle" className="btn-ghost w-full sm:w-auto">Explore All-in-One Bundle</a>
                </div>
            </PageHero>

            {/* Sovereign core preview */}
            <section className="tone-dark py-24 md:py-32">
                <div className="shell max-w-5xl">
                    <Reveal>
                        <figure>
                            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
                                <Image src="/services/jarvis-core.jpg" alt="ApexOne Sovereign Architecture" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 1000px" />
                            </div>
                            <figcaption className="mt-6 grid md:grid-cols-[1fr_auto] gap-4 md:items-end border-t border-line pt-6">
                                <div>
                                    <p className="text-sm text-ink-soft">Sovereign Core · Air-Gapped Private VPC</p>
                                    <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-ink">Full-Stack Cognitive Infrastructure</p>
                                </div>
                                <p className="text-[15px] text-ink-soft md:text-right max-w-sm">
                                    Deploy Growth OS, Golden Goose, and CIIP with the <span className="text-ink font-semibold">Sovereign Enterprise Bundle</span>.*{' '}
                                    <a href="#bundle" className="link-arrow">Learn more <SFChevronRight className="w-3.5 h-3.5" /></a>
                                </p>
                            </figcaption>
                        </figure>
                    </Reveal>
                </div>
            </section>

            {PRODUCTS.map((p, i) => (
                <ProductChapter key={p.id} p={p} index={i} />
            ))}

            {/* Finale — the Sovereign Bundle */}
            <section id="bundle" className="tone-dark chapter scroll-mt-20">
                <div className="shell">
                    <ChapterHeading
                        chapter="VI"
                        label="Sovereign Bundle (All-in-One)"
                        title={<>All three platforms you need.<br /><span className="text-duo">Now in one turnkey sovereign deployment.*</span></>}
                        subtitle="Bundle Growth OS, Golden Goose, and CIIP under a unified private VPC perimeter. Backed by our contractual 90-Day Net Margin Guarantee."
                    />
                    <Reveal className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
                        <Link href="/contact" prefetch={false} className="btn-apex">
                            Schedule 90-Day Implementation Audit <SFArrowRight className="w-4 h-4" />
                        </Link>
                        <Link href="/about" prefetch={false} className="btn-ghost">Learn About Sovereignty</Link>
                    </Reveal>

                    <Reveal className="mt-20 max-w-5xl mx-auto">
                        <div className="grid md:grid-cols-3 border-t border-line">
                            {TIERS.map((t) => (
                                <div
                                    key={t.name}
                                    className={`relative py-8 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 md:border-r last:border-r-0 border-line ${t.featured ? 'md:-mt-px' : ''}`}
                                >
                                    {t.featured && <span className="absolute -top-px left-0 md:left-8 right-0 md:right-8 h-[2px] bg-[#0071e3]" aria-hidden />}
                                    <p className={`text-sm ${t.featured ? 'text-link font-semibold' : 'text-ink-soft'}`}>{t.tier}</p>
                                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">{t.name}</h3>
                                    <p className="mt-3 text-[15px] text-ink-soft leading-relaxed">{t.desc}</p>
                                    <p className="mt-6 text-[15px] font-semibold text-ink">{t.time}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Footnotes */}
            <section className="tone-light py-12">
                <div className="shell max-w-5xl space-y-3 text-[11px] text-ink/40 leading-relaxed">
                    <p>* The ApexOne Sovereign Bundle includes Growth OS, Golden Goose, and CIIP Enclave deployed under a single master services agreement.</p>
                    <p>
                        1. The 90-Day Net Margin Guarantee applies to qualified Sovereign Bundle deployments meeting baseline annual revenue thresholds. Platform support continues at zero engineering cost until the agreed net margin lift targets are achieved.
                    </p>
                    <p>
                        2. Private VPC tenant isolation is configured with dedicated customer KMS encryption keys. Customer data and telemetry stay exclusively within your private perimeter.
                    </p>
                </div>
            </section>
        </SiteShell>
    );
}
