import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';

const PILLARS = [
    {
        title: 'Sovereign Infrastructure',
        desc: 'You own your data lakes, pipeline code, and customer intelligence models 100%. Full freedom of movement, private pools, and intellectual property that is entirely yours.',
        tag: 'Complete IP Ownership',
    },
    {
        title: 'Algorithmic Precision',
        desc: 'Sub-second budget allocation, real-time CPA arbitrage, and automated audience triage that keeps ad spend working at peak efficiency, around the clock.',
        tag: 'Sub-Second Latency',
    },
    {
        title: 'Deterministic Attribution',
        desc: 'Creativity is vital, and cash flow is mathematical. Every campaign, workflow, and customer touchpoint is tied directly to incremental net profit.',
        tag: 'True Unit Economics',
    },
];

/** Three principles, set as an editorial row. */
export default function Principles() {
    return (
        <section id="about" className="tone-light chapter">
            <div className="shell">
                <ChapterHeading
                    label="Sovereign Pillars"
                    align="left"
                    title={<>Three principles.<br /><span className="text-ink-soft">One unshakable standard.</span></>}
                />
                <div className="mt-16 grid md:grid-cols-3 gap-x-10 gap-y-12">
                    {PILLARS.map((p, i) => (
                        <Reveal key={p.title} delay={i * 0.1}>
                            <article className="border-t-2 border-ink pt-6">
                                <p className="text-sm font-semibold text-link">{p.tag}</p>
                                <h3 className="mt-3 text-2xl md:text-[1.75rem] font-semibold tracking-tight text-ink">{p.title}</h3>
                                <p className="mt-4 text-[17px] text-ink-soft leading-relaxed">{p.desc}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
