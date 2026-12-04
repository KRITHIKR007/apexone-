'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, animate } from 'framer-motion';
import SiteShell from '@/components/story/SiteShell';
import PageHero from '@/components/story/PageHero';
import ChapterHeading from '@/components/story/ChapterHeading';
import Reveal from '@/components/story/Reveal';
import Globe from '@/components/story/Globe';
import { LOCATIONS, LocalTime } from '@/components/story/Offices';

const STATS = [
    { label: 'Annual GMV Tracked', prefix: '$', value: 85, suffix: 'M+', decimals: 0 },
    { label: 'Attribution Accuracy', prefix: '', value: 99.4, suffix: '%', decimals: 1 },
    { label: 'Client IP Ownership', prefix: '', value: 100, suffix: '%', decimals: 0 },
    { label: 'Average Profit Lift', prefix: '+', value: 38, suffix: '%', decimals: 0 }
];

const PRINCIPLES = [
    {
        title: 'Asymmetric Moats',
        tagline: 'Build unassailable digital parameters.',
        desc: 'We build beyond standard growth channels. Custom algorithms, proprietary data lakes, and private media structures that belong entirely to you, creating a distinctive advantage that is uniquely yours.',
        stats: [
            { label: 'IP Ownership', val: '100%' },
            { label: 'Data Privacy', val: '100%' },
            { label: 'Architecture Moat', val: 'Proprietary' }
        ]
    },
    {
        title: 'Absolute Speed',
        tagline: 'Reduce decision latency to zero.',
        desc: 'In high-velocity markets, speed is the decisive advantage. By feeding time-aligned intelligence into automated action loops, we compress the time between data detection and market execution from weeks to milliseconds.',
        stats: [
            { label: 'Decision Latency', val: '< 10ms' },
            { label: 'Action Autonomy', val: 'Real-time' },
            { label: 'Campaign Sync Speed', val: 'Instantaneous' }
        ]
    },
    {
        title: 'Sovereign Autonomy',
        tagline: 'Scale margins, not headcount.',
        desc: 'The ApexOne way to scale is algorithmic leverage. We install digital workflows that run your campaigns, monitor code security, and forecast solvency automatically, so your people lead while the system executes.',
        stats: [
            { label: 'Headcount Added', val: 'Zero' },
            { label: 'Workflow Automation Rate', val: '90%+' },
            { label: 'Profit Optimization Focus', val: 'Net Income' }
        ]
    }
];


const GLOBE_POINTS = LOCATIONS.map(({ id, lat, lon }) => ({ id, lat, lon }));

const STACK = ['Shopify Plus', 'Stripe', 'Meta Marketing API', 'Google Cloud', 'AWS', 'PostgreSQL', 'Snowflake', 'OpenAI', 'Anthropic', 'Salesforce', 'Docker', 'Redis'];

function Counter({ prefix, value, suffix, decimals }: { prefix: string; value: number; suffix: string; decimals: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-15% 0px' });
    const [display, setDisplay] = useState(0);
    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, value, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: setDisplay });
        return () => controls.stop();
    }, [inView, value]);
    return (
        <span ref={ref}>
            {prefix}
            {display.toFixed(decimals)}
            {suffix}
        </span>
    );
}

export default function AboutClient() {
    const [activeTab, setActiveTab] = useState(0);
    const [focusCity, setFocusCity] = useState<string | null>(null);
    const active = PRINCIPLES[activeTab];

    return (
        <SiteShell>
            <PageHero
                label="The Leadership"
                palette={['#34d399', '#4f8cff']}
                title={<>WE ARE <br /><span className="text-duo">APEX ONE.</span></>}
                subtitle="A collective of strategists, engineers, and visionaries obsessed with the mathematical certainty of growth."
            />

            {/* Chapter I — Manifesto */}
            <section className="tone-light chapter">
                <div className="shell max-w-5xl">
                    <Reveal>
                        <span className="eyebrow">The Apex Manifesto</span>
                        <h2 className="mt-8 text-4xl md:text-7xl font-bold tracking-[-0.045em] text-ink leading-[1.04]">
                            “We build software that <span className="text-ink-soft">engineers clarity.</span>”
                        </h2>
                        <p className="mt-10 md:ml-[30%] text-xl md:text-2xl text-ink-soft leading-relaxed">
                            In an age of abundant data, ApexOne stands as the signal. We believe the future of enterprise belongs to those who transform fragmented data into operational and financial clarity.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Chapter II — Impact */}
            <section className="tone-light pb-28">
                <div className="shell max-w-6xl">
                    <dl className="grid grid-cols-2 md:grid-cols-4 border-t-2 border-ink">
                        {STATS.map((s, i) => (
                            <Reveal key={s.label} delay={i * 0.08} className="pt-6 pb-2 pr-4 md:border-l first:md:border-l-0 border-line md:pl-6 first:md:pl-0">
                                <dd className="text-4xl md:text-6xl font-bold tracking-[-0.045em] text-ink tabular-nums">
                                    <Counter {...s} />
                                </dd>
                                <dt className="mt-2 text-[15px] text-ink-soft">{s.label}</dt>
                            </Reveal>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Chapter III — The Founder */}
            <section className="tone-grey chapter">
                <div className="shell grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <Reveal>
                        <figure className="max-w-md mx-auto">
                            <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden bg-card">
                                <Image src="/team/krithik.jpg" alt="Krithik R" fill className="object-cover" sizes="(max-width: 1024px) 90vw, 450px" />
                            </div>
                            <figcaption className="mt-4 flex justify-between text-[13px] text-ink-soft">
                                <span className="font-semibold text-ink">Krithik R.</span>
                                <span>Founder & CEO</span>
                            </figcaption>
                        </figure>
                    </Reveal>
                    <Reveal className="space-y-7">
                        <span className="eyebrow">The Architect</span>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-[-0.045em] text-ink">Krithik R.</h2>
                        <p className="text-[15px] text-ink-soft">Chief Executive Officer & Founder</p>
                        <p className="text-2xl md:text-3xl text-ink font-semibold tracking-[-0.02em] leading-snug">“We are here to change the physics of the game.”</p>
                        <div className="space-y-5 text-lg text-ink-soft leading-relaxed">
                            <p>
                                Krithik is a builder at heart. He started ApexOne Studios with a single conviction: a focused team, equipped with sovereign AI infrastructure, can outperform organisations many times its size.
                            </p>
                            <p>
                                As the Architect of the Apex Intelligence Layer, he bridges raw technological capability and high-level business strategy, turning bold ideas into systems that run, measure and improve themselves. His vision is simple: automated, sovereign, and intelligent enterprise.
                            </p>
                        </div>
                        <dl className="grid grid-cols-3 border-t border-line pt-5">
                            {[
                                ['Builds', 'from first principles'],
                                ['Ships', 'at machine speed'],
                                ['Measures', 'in net profit'],
                            ].map(([k, v]) => (
                                <div key={k}>
                                    <dt className="text-xl font-bold tracking-[-0.02em] text-ink">{k}</dt>
                                    <dd className="text-[14px] text-ink-soft">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <a href="https://www.linkedin.com/company/apex-one-studio" target="_blank" rel="noopener noreferrer" className="link-arrow">
                            Connect on LinkedIn →
                        </a>
                    </Reveal>
                </div>
            </section>

            {/* Chapter IV — A Note from the Founder */}
            <section className="tone-dark chapter">
                <div className="shell grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
                    <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
                        <ChapterHeading
                            chapter="III"
                            label="Perspective"
                            align="left"
                            title={<>Choosing to <br /><span className="text-duo">Build Boldly.</span></>}
                        />
                        <Reveal>
                            <p className="text-xl text-ink font-semibold tracking-[-0.01em] leading-relaxed">
                                “Resilience, ambition, creativity, and the courage to keep dreaming bigger with every step forward.”
                            </p>
                            <div className="mt-8 flex items-center gap-4">
                                <span className="relative w-12 h-12 rounded-full overflow-hidden border border-ink/15">
                                    <Image src="/team/krithik.jpg" alt="Krithik R" fill className="object-cover" sizes="48px" />
                                </span>
                                <span>
                                    <span className="block font-semibold text-ink">Krithik R.</span>
                                    <span className="block text-[13px] text-ink-soft">Founder & CEO, ApexOne Studios</span>
                                </span>
                            </div>
                        </Reveal>
                    </div>
                    <Reveal className="lg:col-span-7">
                        <article className="border-t-2 border-ink pt-8">
                            <h3 className="text-sm font-semibold text-ink-soft mb-8">A Note from the Founder</h3>
                            <div className="space-y-6 text-xl text-ink leading-relaxed">
                                <p>
                                    ApexOne Studios was founded on a simple yet uncompromising belief: that the ultimate metric of enterprise growth is technological leverage. We started with a relentless obsession to expand what software can do and engineer sovereign, self-optimizing architectures. Behind every line of code and intelligence model we deploy lies a commitment to resilience — proving that the strongest market positions are built by choosing to push forward and define the path ourselves.
                                </p>
                                <p>
                                    Our mission extends far beyond developing tools; we are here to install a legacy of operational autonomy that empowers enterprises to operate at their absolute best. To every partner, developer, and visionary who has aligned with this standard: thank you for your unwavering trust. This is more than an evolutionary step in software engineering — it is the baseline for what comes next.
                                </p>
                                <div className="pt-8 mt-8 border-t border-line">
                                    <p className="font-semibold text-ink text-2xl tracking-[-0.02em]">Every great story keeps unfolding.</p>
                                    <p className="text-2xl font-semibold tracking-[-0.02em] text-ink-soft">It&apos;s only the beginning.</p>
                                </div>
                            </div>
                        </article>
                    </Reveal>
                </div>
            </section>

            {/* Chapter V — Operating Principles */}
            <section className="tone-light chapter">
                <div className="shell">
                    <ChapterHeading
                        chapter="IV"
                        label="The Apex Code"
                        title="Our Operating Principles."
                        subtitle="We build and deploy systems according to three mathematical growth laws."
                    />
                    <div className="mt-20 grid lg:grid-cols-12 gap-10 lg:gap-16 max-w-6xl mx-auto">
                        <div className="lg:col-span-4 border-t-2 border-ink" role="tablist" aria-label="Operating principles">
                            {PRINCIPLES.map((pr, idx) => (
                                <button
                                    key={pr.title}
                                    role="tab"
                                    aria-selected={activeTab === idx}
                                    onClick={() => setActiveTab(idx)}
                                    className="relative w-full text-left py-5 border-b border-line group"
                                >
                                    <span className={`block text-xl font-semibold tracking-[-0.015em] transition-colors ${activeTab === idx ? 'text-ink' : 'text-ink-soft group-hover:text-ink'}`}>{pr.title}</span>
                                    <span className="block text-[15px] text-ink-soft mt-1">{pr.tagline}</span>
                                    {activeTab === idx && <motion.span layoutId="principle-bar" className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#0071e3]" />}
                                </button>
                            ))}
                        </div>
                        <div className="lg:col-span-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -16 }}
                                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <h3 className="text-4xl md:text-5xl font-bold tracking-[-0.04em] text-ink">{active.title}</h3>
                                    <p className="mt-5 text-xl text-ink-soft leading-relaxed">{active.desc}</p>
                                    <dl className="grid sm:grid-cols-3 mt-10 border-t border-line">
                                        {active.stats.map((st) => (
                                            <div key={st.label} className="pt-5 sm:pr-6">
                                                <dd className="text-3xl font-bold tracking-[-0.03em] text-ink">{st.val}</dd>
                                                <dt className="mt-1 text-[15px] text-ink-soft">{st.label}</dt>
                                            </div>
                                        ))}
                                    </dl>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* Chapter VI — Global Coordinates */}
            <section className="tone-dark chapter overflow-hidden">
                <div className="shell grid lg:grid-cols-12 gap-12 lg:gap-6 items-center">
                    <div className="lg:col-span-5">
                        <ChapterHeading
                            label="Global Coordinates"
                            align="left"
                            title="Global Coordinates."
                            subtitle="Seven cities. One sovereign network, operating across the world’s major financial and technology hubs."
                        />
                        <ul className="mt-12 border-t border-white/10" onMouseLeave={() => setFocusCity(null)}>
                            {LOCATIONS.map((loc) => (
                                <li key={loc.id}>
                                    <button
                                        type="button"
                                        onMouseEnter={() => setFocusCity(loc.id)}
                                        onFocus={() => setFocusCity(loc.id)}
                                        onBlur={() => setFocusCity(null)}
                                        className="w-full text-left py-4 border-b border-white/10 grid grid-cols-[1fr_auto] gap-x-6 gap-y-0.5 group"
                                    >
                                        <span className={`text-xl md:text-2xl font-semibold tracking-tight transition-colors ${focusCity === loc.id ? 'text-white' : 'text-[#d2d2d7] group-hover:text-white'}`}>
                                            {loc.city}
                                        </span>
                                        <span className="text-xl md:text-2xl font-semibold tracking-tight text-[#6e6e73] text-right">
                                            <LocalTime tz={loc.tz} />
                                        </span>
                                        <span className="text-sm text-[#86868b]">{loc.role}</span>
                                        <span className="text-[13px] text-[#6e6e73] text-right self-center tabular-nums">{loc.coord}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 text-xs text-[#6e6e73]">Local time at each office. Drag the globe to explore.</p>
                    </div>
                    <div className="lg:col-span-7">
                        <Globe locations={GLOBE_POINTS} hub="blr" focus={focusCity} className="w-full max-w-[640px] mx-auto lg:ml-auto" />
                    </div>
                </div>
            </section>

            {/* Chapter VII — Stack */}
            <section className="tone-light py-20">
                <p className="text-center text-sm font-semibold text-ink-soft mb-10">Core Technology & Infrastructure Stack</p>
                <div className="relative overflow-hidden mask-fade-x">
                    <div className="flex w-max animate-marquee items-center">
                        {[...STACK, ...STACK].map((p, i) => (
                            <span key={i} className="mx-10 text-3xl md:text-5xl font-bold tracking-[-0.03em] text-ink/20 hover:text-ink transition-colors duration-500 whitespace-nowrap select-none">
                                {p}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </SiteShell>
    );
}
