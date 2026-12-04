import Link from 'next/link';
import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';

const TERMS = [
    { k: 'What You Get', v: 'A full revenue audit — ad spend, CAC, LTV, and profit growth opportunities mapped in writing.' },
    { k: "Who It's For", v: 'Companies doing $500K+ revenue who want to scale with leverage instead of headcount.' },
    { k: 'What It Costs', v: 'The audit is complimentary. Ongoing engagement is scoped after we see your numbers.' },
];

/** The promise, stated as plain terms. */
export default function Promise() {
    return (
        <section className="tone-dark chapter">
            <div className="shell">
                <ChapterHeading
                    label="Our Promise"
                    align="left"
                    title={<>We build systems<br /><span className="text-ink-soft">that deliver.</span></>}
                    subtitle="We partner with companies where Growth OS creates measurable impact. That's why every engagement begins with a complimentary audit — pure insight, at your pace."
                />
                <dl className="mt-16 grid md:grid-cols-3 gap-x-10 border-t border-white/15">
                    {TERMS.map((t, i) => (
                        <Reveal key={t.k} delay={i * 0.1} className="pt-6 pb-8 border-b md:border-b-0 border-white/10">
                            <dt className="text-sm font-semibold text-[#2997ff]">{t.k}</dt>
                            <dd className="mt-3 text-xl leading-snug text-white">{t.v}</dd>
                        </Reveal>
                    ))}
                </dl>
                <Reveal className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-10 border-t border-white/10">
                    <div>
                        <p className="text-2xl font-semibold text-white">Start with the Audit.</p>
                        <p className="mt-1 text-[15px] text-[#86868b]">Complete clarity on where your profit can grow next.</p>
                    </div>
                    <Link href="/contact" prefetch={false} className="btn-apex self-start sm:self-auto">Request the Audit</Link>
                </Reveal>
            </div>
        </section>
    );
}
