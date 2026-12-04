import Link from 'next/link';
import Reveal from '../story/Reveal';
import { SFArrowRight } from '../SFIcons';

/** Epilogue — the next chapter is yours to write. */
export default function Epilogue() {
    return (
        <section id="audit" className="tone-grey chapter min-h-[80vh] flex items-center">
            <div className="shell text-center relative">
                <Reveal >
                    <p className="eyebrow justify-center">Sovereign Architecture Audit</p>
                    <h2 className="mt-6 text-5xl sm:text-6xl md:text-8xl font-bold tracking-[-0.045em] text-ink">
                        Scale with<br />
                        <span className="text-ink-soft">Deterministic Intelligence.</span>
                    </h2>
                    <p className="mt-8 text-lg sm:text-xl text-mist max-w-2xl mx-auto">
                        We map your attribution, benchmark your unit economics, and deploy sovereign neural infrastructure inside your private cloud perimeter.
                    </p>
                    <div className="mt-11 flex flex-col sm:flex-row gap-3 justify-center">
                        <Link href="/contact" prefetch={false} className="btn-apex">
                            Schedule an Architecture Audit <SFArrowRight className="w-4 h-4" />
                        </Link>
                        <Link href="/services#enterprise-os" prefetch={false} className="btn-ghost">
                            Explore Enterprise OS Specs ›
                        </Link>
                    </div>
                    <ul className="mt-16 pt-8 border-t border-line flex flex-col sm:flex-row justify-center gap-x-10 gap-y-3 text-[15px] text-ink-soft">
                        {['Forensic Unit Economics Audit', 'Fully Private Model Training', '90-Day Net Margin Guarantee'].map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
