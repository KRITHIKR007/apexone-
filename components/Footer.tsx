'use client';

import Image from 'next/image';
import Link from 'next/link';
import { LOCATIONS, LocalTime } from './story/Offices';
import ThemeToggle from './ThemeToggle';

const DIRECTORY = [
    {
        title: 'Platforms',
        links: [
            { label: 'Growth OS', href: '/services#growth-os' },
            { label: 'Golden Goose', href: '/services#golden-goose' },
            { label: 'CIIP Enclave', href: '/services#ciip' },
            { label: 'Enterprise OS', href: '/services#enterprise-os' },
            { label: 'Sovereign Bundle', href: '/services' },
        ],
    },
    {
        title: 'Explore',
        links: [
            { label: 'Services', href: '/services' },
            { label: 'Case Studies', href: '/customers' },
            { label: 'Insights', href: '/blog' },
            { label: 'State of AI 2026', href: '/blog/state-of-ai-2026' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About Us', href: '/about' },
            { label: 'Careers', href: '/careers' },
            { label: 'Contact Us', href: '/contact' },
        ],
    },
    {
        title: 'Trust & Legal',
        links: [
            { label: 'Security Enclave', href: '/legal/security' },
            { label: 'Privacy Policy', href: '/legal/privacy' },
            { label: 'Terms of Service', href: '/legal/terms' },
        ],
    },
];

const SOCIAL = [
    { name: 'X', url: 'https://x.com/Apexonestudio' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/apex-one-studio' },
    { name: 'YouTube', url: 'https://www.youtube.com/channel/UCWcqtFUkhYoR5bfD-x0tn-g' },
];

/**
 * The footer follows Apple's quiet structure — footnotes, a directory, a fine print row —
 * with one living detail: the network clock, showing the time right now in every ApexOne city.
 */
export default function Footer() {
    return (
        <footer className="tone-grey text-[12px] leading-[1.4]">
            <div className="max-w-[1080px] mx-auto px-5 md:px-8">
                {/* footnotes */}
                <div className="pt-8 pb-5 border-b border-line text-ink-soft space-y-2">
                    <p>1. The 90-Day Net Margin Guarantee applies to qualified Sovereign Bundle deployments. Platform support continues at zero engineering cost until the agreed net margin lift targets are achieved.</p>
                    <p>2. Tested on sovereign private cloud clusters. Your customer data and telemetry remain fully private and exclusively yours.</p>
                </div>

                {/* breadcrumb + brand line */}
                <div className="py-5 border-b border-line flex items-center justify-between gap-4">
                    <Link href="/" className="flex items-center gap-2 text-ink" aria-label="ApexOne Studios home">
                        <Image src="/logo.png" alt="" width={16} height={16} className="w-4 h-auto" />
                        <span className="text-ink-soft">›</span>
                        <span className="font-semibold">ApexOne Studios</span>
                    </Link>
                    <p className="hidden sm:block text-ink-soft">The AI Operating System for Business Growth.</p>
                </div>

                {/* directory */}
                <nav aria-label="Footer" className="py-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
                    {DIRECTORY.map((col) => (
                        <div key={col.title}>
                            <h3 className="text-[12px] font-semibold tracking-normal text-ink mb-2.5">{col.title}</h3>
                            <ul className="space-y-2">
                                {col.links.map((l) => (
                                    <li key={l.label}>
                                        <Link href={l.href} prefetch={false} className="text-ink-soft hover:text-ink hover:underline underline-offset-2 transition-colors">
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* the network clock */}
                <div className="py-6 border-t border-line">
                    <div className="flex items-baseline justify-between gap-4">
                        <p className="font-semibold text-ink">Seven cities. One sovereign network.</p>
                        <p className="hidden sm:flex items-center gap-2 text-ink-soft">
                            <span className="relative flex w-1.5 h-1.5">
                                <span className="absolute inset-0 rounded-full bg-[#30d158] animate-ping opacity-60" />
                                <span className="relative w-1.5 h-1.5 rounded-full bg-[#30d158]" />
                            </span>
                            Live local time
                        </p>
                    </div>
                    <ul className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-px bg-line rounded-xl overflow-hidden">
                        {LOCATIONS.map((loc) => (
                            <li key={loc.id} className="group bg-canvas px-4 py-3.5 transition-colors hover:bg-canvas-alt">
                                <p className="text-ink-soft">{loc.city}</p>
                                <p className="mt-0.5 text-[22px] font-semibold tracking-[-0.03em] text-ink">
                                    <LocalTime tz={loc.tz} />
                                </p>
                                <p className="mt-0.5 text-[11px] text-ink-soft truncate">{loc.role}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* fine print */}
                <div className="py-5 border-t border-line flex flex-col md:flex-row md:items-center justify-between gap-3 text-ink-soft">
                    <p>Copyright © 2026 ApexOne Studios Inc. All rights reserved.</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        {SOCIAL.map((s) => (
                            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline underline-offset-2">
                                {s.name}
                            </a>
                        ))}
                        <span className="w-px h-3 bg-line" aria-hidden="true" />
                        <Link href="/legal/privacy" className="hover:text-ink hover:underline underline-offset-2">
                            Privacy Policy
                        </Link>
                        <Link href="/legal/terms" className="hover:text-ink hover:underline underline-offset-2">
                            Terms of Service
                        </Link>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </footer>
    );
}
