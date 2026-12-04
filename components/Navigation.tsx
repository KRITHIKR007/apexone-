'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { SFChevronDown } from './SFIcons';

interface NavFlyoutCategory {
    title: string;
    description?: string;
    path: string;
    badge?: string;
}

interface NavItem {
    id: string;
    label: string;
    path: string;
    flyout?: {
        exploreLabel: string;
        primaryItems: NavFlyoutCategory[];
        quickLinksLabel?: string;
        quickLinks?: { label: string; path: string }[];
        featuredCard?: {
            title: string;
            description: string;
            cta: string;
            path: string;
        };
    };
}

const NAV_ITEMS: NavItem[] = [
    {
        id: 'services',
        label: 'Services',
        path: '/services',
        flyout: {
            exploreLabel: 'Core Capabilities',
            primaryItems: [
                {
                    title: 'Autonomous Sales Swarms',
                    description: 'Inbound qualification and outbound deal-closing neural agents',
                    path: '/services#growth-os'
                },
                {
                    title: 'Deterministic Revenue Intelligence',
                    description: 'Predictive revenue forecasting and customer retention pipelines',
                    path: '/services#golden-goose'
                },
                {
                    title: 'Sovereign AI Infrastructure',
                    description: 'Air-gapped models deployed securely on proprietary enclaves',
                    path: '/services#ciip'
                },
                {
                    title: 'Enterprise Operating System',
                    description: 'Full-stack cognitive infrastructure for scaling operations',
                    path: '/services#enterprise-os'
                }
            ],
            quickLinksLabel: 'Deliverables & Audit',
            quickLinks: [
                { label: 'Explore All Services & Ecosystem', path: '/services' },
                { label: 'Schedule Architecture Audit', path: '/contact' },
                { label: 'Client Case Studies & Outcomes', path: '/customers' }
            ],
            featuredCard: {
                title: '90-Day Net Margin Guarantee',
                description: 'We install custom AI neural layers into your business. Your target ROI, verified inside 90 days.',
                cta: 'Explore Services',
                path: '/services'
            }
        }
    },
    {
        id: 'solution',
        label: 'Solution',
        path: '/#solution'
    },
    {
        id: 'outcomes',
        label: 'Case Studies',
        path: '/customers'
    },
    {
        id: 'about',
        label: 'About',
        path: '/about',
        flyout: {
            exploreLabel: 'Company & Guild',
            primaryItems: [
                {
                    title: 'Executive Philosophy',
                    description: 'Why enterprise sovereignty and mathematical rigor matter',
                    path: '/about'
                },
                {
                    title: 'Careers & Talent Guild',
                    description: 'Join our elite research team in Bangalore South and remote',
                    path: '/careers'
                }
            ],
            quickLinksLabel: 'Company',
            quickLinks: [
                { label: 'Executive Team & Founder', path: '/about' },
                { label: 'Open Engineering Roles', path: '/careers' },
                { label: 'Direct Headquarters & Contact', path: '/contact' }
            ]
        }
    },
    {
        id: 'careers',
        label: 'Careers',
        path: '/careers'
    },
    {
        id: 'insights',
        label: 'Insights',
        path: '/blog',
        flyout: {
            exploreLabel: 'Research & Theses',
            primaryItems: [
                {
                    title: 'The Next Era Beyond Traditional SaaS',
                    description: 'Why software-plus-service AI models are replacing seat licenses',
                    path: '/blog/death-of-traditional-saas'
                },
                {
                    title: 'Autonomous Sales with Verified Precision',
                    description: 'RAG pipelines and verified validation in mission-critical sales',
                    path: '/blog/building-autonomous-sales-agents'
                },
                {
                    title: 'Scaling to $50M with 3 Marketers',
                    description: 'Full automated attribution and generative campaign orchestration',
                    path: '/blog/scaling-fintech-to-50m'
                }
            ],
            quickLinksLabel: 'Publications',
            quickLinks: [
                { label: 'Read All Research Articles', path: '/blog' },
                { label: 'State of AI 2026 Report', path: '/blog/state-of-ai-2026' }
            ]
        }
    },
    {
        id: 'contact',
        label: 'Contact',
        path: '/contact'
    }
];

const ease = [0.16, 1, 0.3, 1] as const;

function isActive(item: NavItem, pathname: string, activeSection: string) {
    if (pathname === '/') return item.id === 'solution' && activeSection === 'solution';
    if (item.path === '/blog') return pathname.startsWith('/blog');
    return pathname === item.path;
}

/**
 * The global header. A quiet 48px bar that hides while reading and returns on the way up.
 * Hovering a section opens an Apple-style tray: large type, no boxes, links that settle in
 * one after another, and the page behind softly blurred.
 */
export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);
    const [pointerItem, setPointerItem] = useState<string | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileExpandedItem, setMobileExpandedItem] = useState<string | null>(null);
    const [activeSection, setActiveSection] = useState<string>('');

    const pathname = usePathname();
    const isHome = pathname === '/';
    const prevScrollY = useRef(0);
    const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setIsScrolled(y > 10);
            if (y <= 48) setIsVisible(true);
            else {
                const diff = y - prevScrollY.current;
                if (Math.abs(diff) > 6) setIsVisible(!(diff > 0 && !hoveredItem && !isMobileMenuOpen));
            }
            prevScrollY.current = y;

            if (isHome) {
                const current = ['solution', 'hero'].find((id) => {
                    const r = document.getElementById(id)?.getBoundingClientRect();
                    return r ? r.top <= 120 && r.bottom >= 120 : false;
                });
                setActiveSection(current ?? '');
            }
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome, hoveredItem, isMobileMenuOpen]);

    // close menus on route change (state adjusted during render)
    const [lastPath, setLastPath] = useState(pathname);
    if (lastPath !== pathname) {
        setLastPath(pathname);
        setIsMobileMenuOpen(false);
        setHoveredItem(null);
    }

    // lock page scroll behind the mobile menu
    useEffect(() => {
        document.documentElement.style.overflow = isMobileMenuOpen ? 'hidden' : '';
        return () => {
            document.documentElement.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const open = (id: string) => {
        if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
        setPointerItem(id);
        setHoveredItem(NAV_ITEMS.find((i) => i.id === id)?.flyout ? id : null);
    };
    const close = () => {
        closeTimeoutRef.current = setTimeout(() => {
            setHoveredItem(null);
            setPointerItem(null);
        }, 140);
    };

    const flyout = NAV_ITEMS.find((item) => item.id === hoveredItem)?.flyout;
    const solid = isScrolled || isMobileMenuOpen || !!flyout;

    return (
        <>
            <header
                onMouseLeave={close}
                style={{
                    transform: isVisible || isMobileMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
                    transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="fixed top-0 inset-x-0 z-50 select-none"
            >
                <div className={`nav-bar relative h-12 ${solid ? 'is-solid' : ''}`}>
                    <div className="max-w-[1080px] mx-auto h-full px-5 md:px-8 flex items-center justify-between">
                        <Link href="/" prefetch={false} aria-label="ApexOne Studios home" className="group flex items-center gap-2 shrink-0" onMouseEnter={close}>
                            <Image src="/logo.png" alt="" width={18} height={18} priority className="w-[17px] h-auto transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[60deg]" />
                            <span className="text-[14px] font-semibold tracking-[-0.02em] text-ink">ApexOne</span>
                        </Link>

                        <nav aria-label="Primary" className="hidden md:flex h-full items-center">
                            {NAV_ITEMS.map((item) => {
                                const active = isActive(item, pathname, activeSection);
                                const lit = pointerItem === item.id;
                                return (
                                    <Link
                                        key={item.id}
                                        href={item.path}
                                        prefetch={false}
                                        onMouseEnter={() => open(item.id)}
                                        onFocus={() => open(item.id)}
                                        aria-current={active ? 'page' : undefined}
                                        aria-expanded={item.flyout ? hoveredItem === item.id : undefined}
                                        className={`relative h-full flex items-center px-3 lg:px-4 text-[12px] tracking-[-0.005em] transition-colors duration-300 ${
                                            lit || active ? 'text-ink' : 'text-ink/70 hover:text-ink'
                                        }`}
                                    >
                                        {item.label}
                                        {/* one hairline that glides to whichever item the pointer is on */}
                                        {lit && <motion.span layoutId="nav-hairline" transition={{ type: 'spring', stiffness: 420, damping: 36 }} className="absolute left-3 right-3 lg:left-4 lg:right-4 bottom-[11px] h-px bg-ink" />}
                                        {active && !pointerItem && <span className="absolute left-1/2 -translate-x-1/2 bottom-[7px] w-1 h-1 rounded-full bg-ink" />}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2" onMouseEnter={close}>
                            <ThemeToggle />
                            <Link href="/contact" prefetch={false} className="hidden sm:inline-flex items-center h-7 px-3.5 rounded-full text-[12px] apple-btn-blue tracking-[-0.01em]">
                                Partner With Us
                            </Link>
                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen((o) => !o)}
                                className="md:hidden relative w-9 h-9 -mr-2 grid place-items-center text-ink"
                                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                                aria-expanded={isMobileMenuOpen}
                            >
                                <span className={`absolute w-[17px] h-[1.5px] bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isMobileMenuOpen ? 'rotate-45' : '-translate-y-[3.5px]'}`} />
                                <span className={`absolute w-[17px] h-[1.5px] bg-current rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isMobileMenuOpen ? '-rotate-45' : 'translate-y-[3.5px]'}`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Desktop tray */}
                <AnimatePresence>
                    {flyout && (
                        <motion.div
                            key="tray"
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0, transition: { duration: 0.35, ease } }}
                            transition={{ duration: 0.5, ease }}
                            className="nav-tray hidden md:block overflow-hidden"
                            onMouseEnter={() => hoveredItem && open(hoveredItem)}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={hoveredItem}
                                    initial="hidden"
                                    animate="show"
                                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                                    variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.06 } } }}
                                    className="max-w-[1080px] mx-auto px-8 pt-10 pb-14 grid grid-cols-12 gap-10"
                                >
                                    <div className="col-span-6">
                                        <TrayItem className="text-[12px] text-ink-soft">{flyout.exploreLabel}</TrayItem>
                                        <ul className="mt-4 space-y-4">
                                            {flyout.primaryItems.map((sub) => (
                                                <TrayItem as="li" key={sub.title}>
                                                    <Link href={sub.path} prefetch={false} onClick={() => setHoveredItem(null)} className="group block">
                                                        <span className="block text-[22px] leading-tight font-semibold tracking-[-0.025em] text-ink transition-colors group-hover:text-link">
                                                            {sub.title}
                                                        </span>
                                                        {sub.description && <span className="mt-1 block text-[13px] text-ink-soft">{sub.description}</span>}
                                                    </Link>
                                                </TrayItem>
                                            ))}
                                        </ul>
                                    </div>
                                    {flyout.quickLinks && (
                                        <div className="col-span-3">
                                            <TrayItem className="text-[12px] text-ink-soft">{flyout.quickLinksLabel}</TrayItem>
                                            <ul className="mt-4 space-y-2.5">
                                                {flyout.quickLinks.map((ql) => (
                                                    <TrayItem as="li" key={ql.label}>
                                                        <Link href={ql.path} prefetch={false} onClick={() => setHoveredItem(null)} className="text-[13px] font-semibold text-ink/80 hover:text-ink transition-colors">
                                                            {ql.label}
                                                        </Link>
                                                    </TrayItem>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {flyout.featuredCard && (
                                        <div className="col-span-3">
                                            <TrayItem className="text-[12px] text-ink-soft">Featured</TrayItem>
                                            <TrayItem className="mt-4">
                                                <p className="text-[15px] font-semibold tracking-[-0.015em] text-ink">{flyout.featuredCard.title}</p>
                                                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{flyout.featuredCard.description}</p>
                                                <Link href={flyout.featuredCard.path} prefetch={false} onClick={() => setHoveredItem(null)} className="link-arrow mt-3 text-[13px]">
                                                    {flyout.featuredCard.cta} <span aria-hidden="true">→</span>
                                                </Link>
                                            </TrayItem>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* the page softly blurs behind an open tray */}
            <AnimatePresence>
                {flyout && (
                    <motion.div
                        key="scrim"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                        onMouseEnter={() => {
                            setHoveredItem(null);
                            setPointerItem(null);
                        }}
                        className="hidden md:block fixed inset-0 z-40 bg-black/20 backdrop-blur-md"
                    />
                )}
            </AnimatePresence>

            {/* Mobile menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        key="mobile"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.25 } }}
                        className="md:hidden fixed inset-0 top-12 z-40 bg-canvas overflow-y-auto"
                    >
                        <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }} className="px-8 pt-6 pb-10">
                            <ul>
                                {NAV_ITEMS.map((item) => {
                                    const expanded = mobileExpandedItem === item.id;
                                    return (
                                        <TrayItem as="li" key={item.id} className="border-b border-line">
                                            <div className="flex items-center justify-between">
                                                <Link href={item.path} prefetch={false} onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-[28px] font-semibold tracking-[-0.03em] text-ink">
                                                    {item.label}
                                                </Link>
                                                {item.flyout && (
                                                    <button
                                                        type="button"
                                                        onClick={() => setMobileExpandedItem(expanded ? null : item.id)}
                                                        aria-expanded={expanded}
                                                        aria-label={`More in ${item.label}`}
                                                        className="w-10 h-10 grid place-items-center text-ink-soft"
                                                    >
                                                        <SFChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                                                    </button>
                                                )}
                                            </div>
                                            <AnimatePresence initial={false}>
                                                {item.flyout && expanded && (
                                                    <motion.ul
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.4, ease }}
                                                        className="overflow-hidden"
                                                    >
                                                        {[...item.flyout.primaryItems.map((s) => ({ label: s.title, path: s.path })), ...(item.flyout.quickLinks ?? [])].map((l) => (
                                                            <li key={l.label}>
                                                                <Link href={l.path} prefetch={false} onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-[15px] text-ink-soft">
                                                                    {l.label}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                        <li className="h-4" />
                                                    </motion.ul>
                                                )}
                                            </AnimatePresence>
                                        </TrayItem>
                                    );
                                })}
                            </ul>
                            <TrayItem className="mt-10">
                                <p className="text-[12px] text-ink-soft">Direct Contact</p>
                                <a href="mailto:krithik@apexonestudio.com" className="mt-1 block text-[15px] font-semibold text-ink">
                                    krithik@apexonestudio.com
                                </a>
                                <p className="text-[13px] text-ink-soft">Bangalore South, Karnataka, India</p>
                            </TrayItem>
                            <TrayItem className="mt-8">
                                <Link href="/contact" prefetch={false} onClick={() => setIsMobileMenuOpen(false)} className="btn-apex w-full">
                                    Partner With Us
                                </Link>
                            </TrayItem>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

/** One line of a menu, settling in as part of a stagger. */
function TrayItem({ children, className = '', as = 'div' }: { children: React.ReactNode; className?: string; as?: 'div' | 'li' }) {
    const Comp = as === 'li' ? motion.li : motion.div;
    return (
        <Comp
            variants={{ hidden: { opacity: 0, y: -6 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }}
            className={className}
        >
            {children}
        </Comp>
    );
}
