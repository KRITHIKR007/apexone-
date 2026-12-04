import type { ReactNode } from 'react';
import SiteShell from './SiteShell';
import PageHero from './PageHero';

interface LegalLayoutProps {
    label: string;
    title: string;
    subtitle: string;
    palette: [string, string];
    highlights: { title: string; text: ReactNode }[];
    meta: ReactNode;
    children: ReactNode;
}

/** Shared frame for Privacy, Terms and Security: a calm hero, three highlights, then the document. */
export default function LegalLayout({ label, title, subtitle, palette, highlights, meta, children }: LegalLayoutProps) {
    return (
        <SiteShell>
            <PageHero label={label} title={title} subtitle={subtitle} palette={palette} compact />
            <section className="tone-light pb-28">
                <div className="shell max-w-5xl">
                    <div className="grid md:grid-cols-3 gap-x-10 border-t-2 border-ink">
                        {highlights.map((h) => (
                            <div key={h.title} className="py-6 border-b border-line md:border-b-0">
                                <p className="font-semibold text-ink mb-2">{h.title}</p>
                                <p className="text-[15px] text-ink-soft leading-relaxed">{h.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-14 grid lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-3">
                            <div className="lg:sticky lg:top-28 flex flex-col gap-1 text-[13px] text-ink-soft border-t border-line pt-4">{meta}</div>
                        </div>
                        <div className="lg:col-span-9 prose-apex max-w-3xl">{children}</div>
                    </div>
                </div>
            </section>
        </SiteShell>
    );
}

export function LegalContactCard({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="not-prose mt-16 pt-8 border-t-2 border-ink">
            <p className="text-xl font-semibold tracking-[-0.015em] text-ink mb-3">{title}</p>
            <div className="text-ink-soft text-[15px] leading-relaxed space-y-2">{children}</div>
        </div>
    );
}
