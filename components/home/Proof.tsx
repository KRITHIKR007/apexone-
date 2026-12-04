import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';

const RESULTS = [
    {
        company: 'D2C Health Brand',
        industry: 'E-Commerce · India',
        growth: '+312%',
        metric: 'Revenue growth, year over year',
        quote: 'ApexOne unified our five agencies into one clear dashboard, and the profit jump was immediate — we saw it in the first 30 days.',
        name: 'Rohan M.',
        role: 'Founder & CEO',
    },
    {
        company: 'Performance Marketing Agency',
        industry: 'SaaS · Southeast Asia',
        growth: '6.4x',
        metric: 'ROAS improvement',
        quote: 'I now spend my time on strategy. The Golden Goose dashboard gives me a single number every morning — profit. That is all I need.',
        name: 'Priya S.',
        role: 'Marketing Director',
    },
    {
        company: 'B2B SaaS Platform',
        industry: 'Enterprise SaaS · US',
        growth: '-40%',
        metric: 'Customer acquisition cost',
        quote: 'The automated outbound agents transformed our motion. Our sales team now focuses on closing, pipeline quality went up, and acquisition cost came down.',
        name: 'James T.',
        role: 'Chief Revenue Officer',
    },
];

/** Client results: the numbers first, then the people behind them. */
export default function Proof() {
    return (
        <section id="testimonials" className="tone-light chapter">
            <div className="shell">
                <ChapterHeading
                    label="Client Results"
                    title={<>Words are welcome.<br /><span className="text-ink-soft">The P&L tells the story.</span></>}
                    subtitle="Results from partners after deploying the Apex Operating System."
                />

                <div className="mt-20 grid md:grid-cols-3 md:divide-x divide-line border-y border-line">
                    {RESULTS.map((r, i) => (
                        <Reveal key={r.name} delay={i * 0.1} className="py-10 md:px-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-line last:border-b-0">
                            <p className="text-6xl lg:text-7xl font-bold tracking-[-0.05em] text-ink tabular-nums">{r.growth}</p>
                            <p className="mt-2 text-[15px] text-ink-soft">{r.metric}</p>
                            <p className="mt-1 text-[15px] font-semibold text-ink">{r.company}</p>
                        </Reveal>
                    ))}
                </div>

                <div className="mt-14 grid md:grid-cols-3 gap-x-10 gap-y-12">
                    {RESULTS.map((r, i) => (
                        <Reveal key={r.name} delay={0.1 + i * 0.1}>
                            <figure>
                                <blockquote className="text-xl leading-snug font-medium tracking-tight text-ink">“{r.quote}”</blockquote>
                                <figcaption className="mt-5 text-[15px]">
                                    <span className="font-semibold text-ink">{r.name}</span>
                                    <span className="text-ink-soft"> · {r.role}, {r.industry}</span>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>

                <p className="mt-14 text-xs text-ink-soft">
                    Names anonymized at client request. Full case studies available during discovery call.
                </p>
            </div>
        </section>
    );
}
