import Link from 'next/link';
import ChapterHeading from '../story/ChapterHeading';
import Reveal from '../story/Reveal';
import { SFArrowRight } from '../SFIcons';

const SPEC = [
    { k: 'Growth OS', v: 'Autonomous SDR swarms' },
    { k: 'Golden Goose', v: 'Real-time audited P&L' },
    { k: 'CIIP Enclave', v: 'Air-gapped KMS privacy' },
    { k: 'Deployment', v: 'Unified private VPC · 30 days full turnkey' },
    { k: 'Consolidates', v: '6+ SaaS subscriptions and agencies' },
];

/** The Sovereign Bundle, presented as a spec sheet. */
export default function TheStack() {
    return (
        <section id="services" className="tone-grey chapter">
            <div className="shell">
                <ChapterHeading
                    label="ApexOne Services"
                    title={<>The best of ApexOne.<br /><span className="text-ink-soft">All in one sovereign stack.</span></>}
                    subtitle="Connect autonomous sales swarms, deterministic revenue intelligence, and air-gapped security enclaves across your entire business."
                />
                <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-6">
                    <Link href="/contact" prefetch={false} className="btn-apex">Scope Deployment</Link>
                    <a href="#bundle" className="link-arrow">Explore Sovereign Bundle <SFArrowRight className="w-4 h-4" /></a>
                </Reveal>

                <Reveal className="mt-20">
                    <div id="bundle" className="tone-dark rounded-[28px] bg-black overflow-hidden grid lg:grid-cols-2">
                        <div className="p-8 sm:p-12 lg:p-16 flex flex-col">
                            <p className="text-sm font-semibold text-[#2997ff]">ApexOne Unified · The All-in-One Bundle</p>
                            <h3 className="mt-4 text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-white">
                                One sovereign contract.<br />
                                <span className="text-[#86868b]">Complete cognitive execution.</span>
                            </h3>
                            <p className="mt-6 text-[17px] text-[#a1a1a6] leading-relaxed max-w-md">
                                Bundle Growth OS, Golden Goose, and CIIP under a unified private VPC deployment, one automated, deterministic execution layer.
                            </p>
                            <div className="mt-auto pt-10 flex flex-wrap items-center gap-6">
                                <Link href="/contact" prefetch={false} className="btn-apex">Scope Sovereign Bundle</Link>
                                <Link href="/about" prefetch={false} className="link-arrow text-[15px]">Learn about our standard <SFArrowRight className="w-4 h-4" /></Link>
                            </div>
                        </div>
                        <div className="p-8 sm:p-12 lg:p-16 lg:border-l border-white/10 bg-[#0b0b0d]">
                            <dl>
                                {SPEC.map((row) => (
                                    <div key={row.k} className="grid grid-cols-[9rem_1fr] gap-4 py-5 border-b border-white/10 first:pt-0">
                                        <dt className="text-[15px] text-[#86868b]">{row.k}</dt>
                                        <dd className="text-[15px] text-[#f5f5f7]">{row.v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="mt-8">
                                <p className="text-[15px] font-semibold text-white">90-Day Net Margin Guarantee</p>
                                <p className="mt-1.5 text-[15px] text-[#a1a1a6] leading-relaxed">
                                    Your target ROI is verified inside 90 days, and we keep working at our cost until it is.
                                </p>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
