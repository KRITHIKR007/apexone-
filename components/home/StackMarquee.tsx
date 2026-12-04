'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const TECH = [
    ['AlloyDB', 'alloydb'], ['BigQuery', 'bigquery'], ['Google Cloud', 'google-cloud'], ['Vertex AI', 'vertex-ai'],
    ['Databricks', 'databricks'], ['Apache Iceberg', 'apache-iceberg'], ['Snowflake', 'snowflake'], ['Apache Spark', 'apache-spark'],
    ['ClickHouse', 'clickhouse'], ['Apache Kafka', 'kafka'], ['PostgreSQL', 'postgresql'], ['Redis', 'redis'],
    ['Claude', 'claude'], ['Anthropic', 'anthropic'], ['LangChain', 'langchain'], ['Python', 'python'],
    ['AWS', 'aws'], ['Azure', 'azure'], ['Kubernetes', 'kubernetes'], ['Docker', 'docker'],
    ['Stripe', 'stripe'], ['Shopify Plus', 'shopify'], ['Meta', 'meta'], ['Salesforce', 'salesforce'], ['HubSpot', 'hubspot']
] as const;

/**
 * Interlude: the foundations the Apex Core is built upon.
 * An endless conveyor on a tilted stage. As each technology reaches centre stage
 * it is elevated: it rises, takes its true colour and casts a shadow, then settles back.
 */
export default function StackMarquee() {
    const stageRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const stage = stageRef.current;
        const track = trackRef.current;
        if (!stage || !track) return;
        const items = Array.from(track.children) as HTMLElement[];
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let centres: number[] = [];
        let half = 0;
        let stageW = 0;
        const measure = () => {
            centres = items.map((el) => el.offsetLeft + el.offsetWidth / 2);
            half = track.scrollWidth / 2;
            stageW = stage.clientWidth;
        };
        measure();

        let x = 0;
        let speed = 38; // px per second
        let target = 38;
        let last = performance.now();
        let raf = 0;
        let running = false;

        const frame = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            speed += (target - speed) * 0.06;
            if (!reduce) x = (x - speed * dt) % half;
            track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
            const mid = stageW / 2;
            for (let i = 0; i < items.length; i++) {
                let c = centres[i] + x;
                if (c < -200) c += half * 2; // keep the measurement in the visible loop
                const d = Math.abs(c - mid) / (stageW * 0.5);
                const lift = Math.pow(Math.max(0, 1 - d * 1.5), 2);
                const el = items[i];
                el.style.transform = `translate3d(0, ${(-lift * 34).toFixed(1)}px, ${(lift * 90).toFixed(1)}px) scale(${(1 + lift * 0.32).toFixed(3)})`;
                el.style.opacity = (0.32 + lift * 0.68).toFixed(3);
                el.style.filter = `grayscale(${(1 - lift).toFixed(2)})`;
                const shadow = el.lastElementChild as HTMLElement | null;
                if (shadow) {
                    shadow.style.opacity = (lift * 0.9).toFixed(3);
                    shadow.style.transform = `translate3d(-50%, ${(lift * 34).toFixed(1)}px, 0) scale(${(0.6 + lift * 0.5).toFixed(3)})`;
                }
            }
            if (running) raf = requestAnimationFrame(frame);
        };

        const sync = (visible: boolean) => {
            if (visible && !running) {
                running = true;
                last = performance.now();
                raf = requestAnimationFrame(frame);
            } else if (!visible && running) {
                running = false;
                cancelAnimationFrame(raf);
            }
        };
        const io = new IntersectionObserver(([e]) => sync(e.isIntersecting));
        io.observe(stage);
        const slow = () => (target = 10);
        const resume = () => (target = 38);
        stage.addEventListener('pointerenter', slow);
        stage.addEventListener('pointerleave', resume);
        window.addEventListener('resize', measure);
        return () => {
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            stage.removeEventListener('pointerenter', slow);
            stage.removeEventListener('pointerleave', resume);
            window.removeEventListener('resize', measure);
        };
    }, []);

    return (
        <section aria-label="Technology foundation" className="tone-light relative pt-24 pb-20 overflow-hidden">
            <div className="shell text-center">
                <p className="text-sm font-semibold text-link">The Foundation</p>
                <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-[-0.04em] text-ink">
                    Built on the platforms <span className="text-ink-soft">the world already trusts.</span>
                </h2>
                <p className="mt-4 text-[15px] text-ink-soft">Enterprise Data Lakehouse, Autonomous Agents & Cloud Architecture</p>
            </div>

            <div ref={stageRef} className="relative mt-14 mask-fade-x" style={{ perspective: 900, perspectiveOrigin: '50% 20%' }}>
                {/* the stage floor */}
                <div
                    aria-hidden
                    className="absolute left-0 right-0 top-[58%] h-40 origin-top"
                    style={{
                        transform: 'rotateX(72deg)',
                        background:
                            'repeating-linear-gradient(90deg, color-mix(in srgb, var(--ink) 7%, transparent) 0 1px, transparent 1px 56px), linear-gradient(180deg, color-mix(in srgb, var(--ink) 5%, transparent), transparent)',
                    }}
                />
                <div className="relative h-36 flex items-center" style={{ transformStyle: 'preserve-3d' }}>
                    <div ref={trackRef} className="flex w-max items-center gap-16 will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
                        {[...TECH, ...TECH].map(([name, icon], i) => (
                            <div key={i} className="relative flex items-center gap-3 shrink-0 will-change-transform" style={{ opacity: 0.4 }} aria-hidden={i >= TECH.length}>
                                <span className="w-8 h-8 flex items-center justify-center">
                                    <Image src={`/logos/${icon}.svg`} alt={i < TECH.length ? `${name} logo` : ''} width={28} height={28} className="w-full h-full object-contain" unoptimized />
                                </span>
                                <span className="text-xl font-semibold tracking-[-0.02em] text-ink whitespace-nowrap">{name}</span>
                                <span aria-hidden className="absolute left-1/2 top-full mt-3 w-full h-3 rounded-[50%] bg-black/25 blur-md opacity-0" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
