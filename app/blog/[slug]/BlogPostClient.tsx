'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import SiteShell from '@/components/story/SiteShell';
import Reveal from '@/components/story/Reveal';
import BriefingSignup from '@/components/story/BriefingSignup';
import { POSTS, POST_ORDER } from '../posts';

export default function BlogPostClient({ slug }: { slug: string }) {
    const { scrollYProgress, scrollY } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
    const heroY = useTransform(scrollY, [0, 900], [0, 180]);
    const heroScale = useTransform(scrollY, [0, 900], [1.08, 1.18]);
    const heroFade = useTransform(scrollY, [0, 500], [1, 0]);
    const post = POSTS[slug];

    if (!post) {
        return (
            <SiteShell>
                <section className="min-h-[70vh] flex items-center justify-center pt-32 pb-20 text-center">
                    <div className="shell">
                        <span className="eyebrow justify-center">Insights</span>
                        <h1 className="mt-6 text-5xl font-semibold text-ink">A new chapter awaits.</h1>
                        <p className="mt-4 text-ink-soft">This insight has a new home. Explore the full Intelligence Hub for every article.</p>
                        <Link href="/blog" className="btn-apex mt-10">Explore the Intelligence Hub</Link>
                    </div>
                </section>
            </SiteShell>
        );
    }

    const order = [...POST_ORDER, 'state-of-ai-2026'];
    const next = POSTS[order[(order.indexOf(slug) + 1) % order.length]];
    const url = `https://apexonestudio.com/blog/${slug}`;
    const shares = [
        { label: 'X / Twitter', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}` },
        { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
        { label: 'Email', href: `mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(url)}` }
    ];

    return (
        <SiteShell>
            <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-[#0071e3]" />

            {/* Full-bleed cover */}
            <header className="tone-dark relative h-[100svh] min-h-[640px] overflow-hidden bg-black">
                <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={post.image} alt="" className="w-full h-full object-cover" />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
                <motion.div style={{ opacity: heroFade }} className="relative h-full shell max-w-5xl flex flex-col justify-end pb-16 md:pb-24">
                    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-semibold text-[#2997ff]">
                        {post.category} · {post.readTime}
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold tracking-[-0.045em] leading-[1.03] text-white"
                    >
                        {post.title}
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-5 text-lg md:text-xl text-[#d2d2d7] max-w-3xl leading-relaxed">
                        {post.excerpt}
                    </motion.p>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 flex items-center gap-3">
                        <span className="relative w-11 h-11 rounded-full overflow-hidden">
                            <Image src="/team/krithik.jpg" alt="Krithik R" fill className="object-cover" sizes="44px" />
                        </span>
                        <span className="text-[14px] leading-tight">
                            <span className="block font-semibold text-white">{post.author}</span>
                            <span className="block text-[#86868b]">
                                {post.role} · {post.date}
                            </span>
                        </span>
                    </motion.div>
                </motion.div>
            </header>

            <div className="shell max-w-6xl pt-20 pb-28">
                <div className="flex flex-col lg:flex-row gap-16">
                    <aside className="hidden lg:block w-56 shrink-0 h-fit sticky top-28 space-y-10 text-[15px]">
                        <div className="border-t-2 border-ink pt-4">
                            <p className="text-[13px] font-semibold text-ink-soft mb-3">Executive Summary</p>
                            <ul className="space-y-2">
                                {['Outcome over Output', 'Agentic Workflows', 'Zero Latency Ops'].map((t) => (
                                    <li key={t} className="font-semibold text-ink">{t}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="border-t border-line pt-4">
                            <p className="text-[13px] font-semibold text-ink-soft mb-3">Share Insights</p>
                            <ul className="space-y-2">
                                {shares.map((s) => (
                                    <li key={s.label}>
                                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link hover:underline underline-offset-4">
                                            {s.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="border-t border-line pt-4">
                            <p className="font-semibold text-ink mb-1">Stay Informed</p>
                            <p className="text-[13px] text-ink-soft mb-4">Get the latest AI briefings in your inbox.</p>
                            <BriefingSignup compact />
                        </div>
                    </aside>

                    <article className="flex-1 min-w-0 max-w-3xl">
                        <div className="mb-14 py-7 border-y border-line grid md:grid-cols-[1fr_auto] gap-6 md:items-center">
                            <div>
                                <p className="text-sm font-semibold text-ink mb-2">TL;DR: The Core Argument</p>
                                <p className="text-lg text-ink-soft leading-relaxed">
                                    In this piece, we explore how the shift from generative prompts to autonomous agents is rewriting the operational playbooks of the top 1% of global enterprises.
                                </p>
                            </div>
                            <div className="md:text-right md:pl-8 md:border-l border-line">
                                <div className="text-5xl font-bold tracking-[-0.04em] text-ink">84%</div>
                                <div className="text-[13px] text-ink-soft">Ops Efficiency Lift</div>
                            </div>
                        </div>

                        <div className="prose-apex">{post.content}</div>

                        <aside className="mt-20 grid sm:grid-cols-[96px_1fr] gap-6 items-start py-8 border-y border-line">
                            <span className="relative w-24 h-24 rounded-full overflow-hidden">
                                <Image src="/team/krithik.jpg" alt="Krithik R" fill className="object-cover" sizes="96px" />
                            </span>
                            <span>
                                <span className="block text-[13px] font-semibold text-ink-soft">About the author</span>
                                <span className="block mt-1 text-xl font-semibold tracking-[-0.015em] text-ink">Krithik R., Founder & CEO</span>
                                <span className="block mt-2 text-[15px] text-ink-soft leading-relaxed">
                                    Krithik founded ApexOne Studios to give every ambitious business the kind of sovereign AI infrastructure once reserved for the largest enterprises. He writes about what it takes to build it.
                                </span>
                                <a href="https://www.linkedin.com/company/apex-one-studio" target="_blank" rel="noopener noreferrer" className="link-arrow text-[15px] mt-3">
                                    Follow on LinkedIn ›
                                </a>
                            </span>
                        </aside>

                        <div className="mt-12 pt-8 border-t-2 border-ink flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <Link href={`/blog/${next.slug}`} className="group">
                                <span className="block text-[13px] text-ink-soft">Next Insight</span>
                                <span className="block mt-1 text-xl font-semibold tracking-[-0.015em] text-ink group-hover:text-link transition-colors">{next.title} →</span>
                            </Link>
                            <Link href="/blog" className="btn-ghost shrink-0">Back to Intelligence Hub</Link>
                        </div>
                    </article>
                </div>
            </div>

            <section className="tone-grey chapter">
                <div className="shell max-w-3xl text-center">
                    <Reveal>
                        <span className="eyebrow justify-center">The Intelligence Layer</span>
                        <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-[-0.04em] text-ink">Strategy, powered by the math.</h2>
                        <p className="mt-4 text-ink-soft text-lg">Subscribe to the ApexOne Studios Briefing for every deep dive into the business of autonomous AI.</p>
                        <div className="mt-10 max-w-xl mx-auto">
                            <BriefingSignup />
                        </div>
                    </Reveal>
                </div>
            </section>
        </SiteShell>
    );
}
