import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';

const COLUMNS = [
    {
        title: 'Who We Partner With',
        intro: 'Established founders, CROs, and finance leaders who recognize that sustainable growth comes from software leverage and focused, high-impact teams.',
        items: [
            { label: 'Annual Revenue', desc: '$500K - $50M ARR seeking margin optimization' },
            { label: 'Lean Culture', desc: 'Prioritizes automated accuracy and empowered operators' },
            { label: 'Data Ready', desc: 'Has existing traffic, transactions, or CRM activity to analyze' },
        ],
    },
    {
        title: 'What We Champion Together',
        intro: 'Outcome-driven systems: engineered infrastructure, measurable output and reporting anchored in net cash flow, with leaders who value output above hours.',
        items: [
            { label: 'Proven Traction', desc: 'Live products with historical data ready to compound' },
            { label: 'Business Metrics', desc: 'Net cash flow and LTV as the north-star numbers' },
            { label: 'Autonomous Execution', desc: 'Autonomous dashboards that free teams to lead strategy' },
        ],
    },
];

/** Who the system is built for, as a two-column brief. */
export default function Partnership() {
    return (
        <section className="tone-light chapter">
            <div className="shell">
                <ChapterHeading
                    label="Partnership Profile"
                    align="left"
                    title={<>Built for Operators Seeking<br /><span className="text-ink-soft">Pure Leverage.</span></>}
                />
                <div className="mt-16 grid lg:grid-cols-2 gap-x-16 gap-y-14">
                    {COLUMNS.map((c, i) => (
                        <Reveal key={c.title} delay={i * 0.1}>
                            <h3 className="text-2xl font-semibold tracking-tight text-ink">{c.title}</h3>
                            <p className="mt-3 text-[17px] text-ink-soft leading-relaxed max-w-lg">{c.intro}</p>
                            <dl className="mt-8 border-t border-line">
                                {c.items.map((it) => (
                                    <div key={it.label} className="grid sm:grid-cols-[12rem_1fr] gap-1 sm:gap-6 py-5 border-b border-line">
                                        <dt className="text-[15px] font-semibold text-ink">{it.label}</dt>
                                        <dd className="text-[15px] text-ink-soft">{it.desc}</dd>
                                    </div>
                                ))}
                            </dl>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
