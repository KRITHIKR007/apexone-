'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import SiteShell from '@/components/story/SiteShell';
import Reveal from '@/components/story/Reveal';
import TextTabs from '@/components/story/TextTabs';
import BriefingSignup from '@/components/story/BriefingSignup';
import { POSTS, POST_ORDER, type BlogPost } from './posts';

const CATEGORIES = ['All', 'Strategy', 'AI Engineering', 'Growth', 'Security', 'Intelligence', 'Case Studies'];

/** Frames that fly past the reader in the opening tunnel: [x vw, y vh, start depth, width vw]. */
const TUNNEL: [number, number, number, number][] = [
    [-30, -18, -300, 24],
    [30, 16, -600, 26],
    [-26, 24, -950, 22],
    [33, -22, -1250, 23],
    [-4, -32, -1600, 20],
    [6, 32, -1900, 21],
    [-36, 2, -2250, 22],
    [36, 0, -2550, 22],
    [-18, -28, -2900, 20],
    [20, 26, -3200, 21],
    [-30, 20, -3500, 22],
    [28, -26, -3800, 22],
];

function TunnelFrame({ post, spec, progress }: { post: BlogPost; spec: (typeof TUNNEL)[number]; progress: MotionValue<number> }) {
    const [x, y, z0, w] = spec;
    const z = useTransform(progress, [0, 1], [z0, z0 + 4300]);
    const opacity = useTransform(z, [-3600, -2400, 250, 700], [0, 1, 1, 0]);
    return (
        <motion.div
            style={{ x: `${x}vw`, y: `${y}vh`, z, opacity, width: `max(${w}vw, 150px)`, translateX: '-50%', translateY: '-50%' }}
            className="absolute left-1/2 top-1/2"
        >
            <div className="aspect-[4/3] rounded-[14px] overflow-hidden bg-[#161617]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt="" className="w-full h-full object-cover" />
            </div>
            <p className="mt-2 text-[12px] text-[#86868b] truncate">
                {post.category} · {post.title}
            </p>
        </motion.div>
    );
}

export default function BlogClient() {
    const [category, setCategory] = useState('All');
    const tunnelRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: tunnelRef, offset: ['start start', 'end end'] });
    const titleScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.5]);
    const titleOpacity = useTransform(scrollYProgress, [0.6, 0.85], [1, 0]);
    const introOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    const all = [POSTS['state-of-ai-2026'], ...POST_ORDER.map((s) => POSTS[s])];
    const articles = POST_ORDER.map((s) => POSTS[s]).filter(
        (a) => category === 'All' || a.category === category || (category === 'Case Studies' && a.category === 'Case Study')
    );
    const featured = POSTS['state-of-ai-2026'];

    return (
        <SiteShell>
            {/* Opening: a tunnel of stories flying toward the reader */}
            <section ref={tunnelRef} className="tone-dark relative bg-black h-[280vh]" aria-label="ApexOne Insights">
                <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ perspective: 900 }}>
                    <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
                        {TUNNEL.map((spec, i) => (
                            <TunnelFrame key={i} post={all[i % all.length]} spec={spec} progress={scrollYProgress} />
                        ))}
                    </div>
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.2)_55%,transparent_80%)] pointer-events-none" />
                    <motion.div style={{ opacity: titleOpacity }} className="relative h-full flex flex-col items-center justify-center text-center px-6">
                        <p className="text-sm font-semibold text-[#2997ff]">ApexOne Insights</p>
                        <motion.h1 style={{ scale: titleScale }} className="mt-4 text-[4.5rem] sm:text-[8rem] lg:text-[11rem] leading-[0.85] font-bold tracking-[-0.06em] text-[#f5f5f7]">Insights.</motion.h1>
                        <p className="mt-6 text-xl md:text-2xl text-[#86868b] max-w-xl">
                            Field notes from the founder&apos;s desk on AI, growth and the business of building what comes next.
                        </p>
                        <div className="mt-8 flex items-center gap-3 text-left">
                            <span className="relative w-10 h-10 rounded-full overflow-hidden">
                                <Image src="/team/krithik.jpg" alt="Krithik R" fill className="object-cover" sizes="40px" />
                            </span>
                            <span className="text-[14px] leading-tight">
                                <span className="block font-semibold text-[#f5f5f7]">Krithik R.</span>
                                <span className="block text-[#86868b]">Founder & CEO, ApexOne Studios</span>
                            </span>
                        </div>
                    </motion.div>
                    <motion.p style={{ opacity: introOpacity }} className="absolute bottom-8 inset-x-0 text-center text-[12px] text-[#86868b]">
                        Scroll to step inside
                    </motion.p>
                </div>
            </section>

            {/* A note from the founder */}
            <section className="tone-light chapter">
                <div className="shell max-w-6xl grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <Reveal className="lg:col-span-4">
                        <figure>
                            <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-card">
                                <Image src="/team/krithik.jpg" alt="Krithik R" fill className="object-cover" sizes="(max-width: 1024px) 90vw, 380px" />
                            </div>
                            <figcaption className="mt-3 text-[13px] text-ink-soft">Krithik R. · Founder & CEO</figcaption>
                        </figure>
                    </Reveal>
                    <Reveal className="lg:col-span-8">
                        <p className="text-sm font-semibold text-link">Why I Write</p>
                        <blockquote className="mt-5 text-3xl md:text-5xl font-bold tracking-[-0.04em] leading-[1.1] text-ink">
                            “Every note here comes from the build: what we learn deploying AI inside real businesses, written down so the next operator can move faster.”
                        </blockquote>
                        <p className="mt-6 text-lg text-ink-soft leading-relaxed max-w-2xl">
                            Strategy, engineering, security and the numbers behind growth. One founder&apos;s view from inside the work, shared openly.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Featured report, full bleed */}
            <section className="tone-dark relative" aria-label="Featured report">
                <Link href={`/blog/${featured.slug}`} className="group block relative h-[88svh] min-h-[560px] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={featured.image} alt="" className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1600ms] ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10" />
                    <div className="relative h-full shell max-w-6xl flex flex-col justify-end pb-16 md:pb-24">
                        <p className="text-sm font-semibold text-[#2997ff]">Featured Report · {featured.readTime}</p>
                        <h2 className="mt-4 text-4xl md:text-7xl font-bold tracking-[-0.045em] leading-[1.02] text-white max-w-4xl">{featured.title}</h2>
                        <p className="mt-5 text-lg md:text-xl text-[#d2d2d7] max-w-2xl leading-relaxed">{featured.excerpt}</p>
                        <span className="mt-8 inline-flex items-center gap-2 text-[17px] font-semibold text-white">
                            Read the report <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                    </div>
                </Link>
            </section>

            {/* The library */}
            <section className="tone-light chapter">
                <div className="shell max-w-6xl">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-5 border-b border-line">
                        <div>
                            <p className="text-sm font-semibold text-link">The Library</p>
                            <h2 className="mt-3 text-4xl md:text-6xl font-bold tracking-[-0.045em] text-ink">Latest notes.</h2>
                        </div>
                        <TextTabs id="blog" label="Filter articles" options={CATEGORIES} value={category} onChange={setCategory} />
                    </div>

                    <motion.div layout className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                        <AnimatePresence mode="popLayout">
                            {articles.map((article, i) => {
                                const lead = i === 0;
                                return (
                                    <motion.div
                                        key={article.slug}
                                        layout
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                        className={lead ? 'md:col-span-2 lg:col-span-3' : ''}
                                    >
                                        <Link href={`/blog/${article.slug}`} className={`group grid h-full ${lead ? 'lg:grid-cols-12 gap-x-12 items-center' : ''}`}>
                                            <div className={`relative overflow-hidden rounded-[18px] bg-card ${lead ? 'lg:col-span-7 aspect-[16/10]' : 'aspect-[4/3]'}`}>
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={article.image} alt="" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
                                            </div>
                                            <div className={lead ? 'lg:col-span-5' : ''}>
                                                <p className="mt-5 text-[13px] font-semibold text-link">{article.category}</p>
                                                <h3
                                                    className={`mt-2 font-bold tracking-[-0.03em] text-ink group-hover:text-link transition-colors ${lead ? 'text-3xl md:text-5xl leading-[1.05]' : 'text-xl leading-snug'}`}
                                                >
                                                    {article.title}
                                                </h3>
                                                <p className={`mt-3 text-ink-soft leading-relaxed ${lead ? 'text-lg' : 'text-[15px] line-clamp-3'}`}>{article.excerpt}</p>
                                                <p className="mt-4 flex items-center gap-2 text-[13px] text-ink-soft">
                                                    <span className="relative w-5 h-5 rounded-full overflow-hidden">
                                                        <Image src="/team/krithik.jpg" alt="" fill className="object-cover" sizes="20px" />
                                                    </span>
                                                    Krithik R. · {article.date} · {article.readTime}
                                                </p>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Briefing */}
            <section className="tone-dark chapter">
                <div className="shell max-w-3xl text-center">
                    <Reveal>
                        <p className="text-sm font-semibold text-[#2997ff]">The ApexOne Briefing</p>
                        <h2 className="mt-4 text-4xl sm:text-6xl font-bold tracking-[-0.045em] text-ink">Get Intelligence Delivered</h2>
                        <p className="text-ink-soft text-lg mt-4 mb-10">Join 15,000+ executives who read our weekly briefing on AI and growth.</p>
                        <div className="max-w-xl mx-auto">
                            <BriefingSignup />
                        </div>
                        <p className="mt-8 text-[13px] text-ink-soft">Written personally by Krithik R., Founder & CEO.</p>
                    </Reveal>
                </div>
            </section>
        </SiteShell>
    );
}
