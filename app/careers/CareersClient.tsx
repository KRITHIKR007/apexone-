'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import SiteShell from '@/components/story/SiteShell';
import PageHero from '@/components/story/PageHero';
import ChapterHeading from '@/components/story/ChapterHeading';
import Reveal from '@/components/story/Reveal';
import TextTabs from '@/components/story/TextTabs';

const jobs = [
    {
        id: 'ai-eng-1',
        title: 'Principal AI Systems Engineer',
        level: 'Senior / Lead',
        department: 'AI Engineering',
        image: '/careers/neural_systems.png',
        location: 'Bengaluru / Remote',
        salary: 'Top Tier / Role-Based',
        manager: 'Head of Engineering',
        responsibilities: [
            "Architecting production RAG pipelines, agentic tool-calling, and evaluation loops.",
            "Designing low-latency inference protocols and guardrails for autonomous client-facing agents.",
            "Benchmarking frontier models for enterprise accuracy, cost, and sub-second execution."
        ],
        description: 'Lead multi-agent architectural design. Build autonomous reasoning pipelines that drive measurable business outcomes.'
    },
    {
        id: 'data-infra-1',
        title: 'Data Infrastructure & Pipeline Lead',
        level: 'Staff / Lead',
        department: 'Engineering',
        image: '/careers/founding_infra.png',
        location: 'Bengaluru (Hybrid)',
        salary: 'Strategic Equity + Range',
        manager: 'Founder & CEO',
        responsibilities: [
            "Scaling distributed event-driven ingestion across Shopify, Stripe, Meta Ads, and PostgreSQL.",
            "Building resilient webhook pipelines and real-time P&L attribution calculating engines.",
            "Enforcing SOC-2 ready data encryption enclaves and client IP protection."
        ],
        description: 'Build the sovereign data pipelines that power Golden Goose. Engineer resilient enterprise data infrastructure.'
    },
    {
        id: 'fullstack-eng-1',
        title: 'Senior Full-Stack Product Engineer',
        level: 'Senior',
        department: 'Engineering',
        image: '/careers/engineering.png',
        location: 'Bengaluru / Remote',
        salary: 'Competitive Range',
        manager: 'Engineering Lead',
        responsibilities: [
            "Building high-performance telemetry cockpits with Next.js, TypeScript, and modern styling.",
            "Crafting interactive real-time data visualization widgets and telemetry graphs.",
            "Designing seamless developer experience and secure role-based access controls."
        ],
        description: 'Craft intuitive, sub-second telemetry dashboards and command centers for modern enterprise operators.'
    },
    {
        id: 'growth-strat-1',
        title: 'Quantitative Growth Strategist',
        level: 'Senior',
        department: 'Growth & Strategy',
        image: '/careers/ai_product_manager.png',
        location: 'Bengaluru / Hybrid',
        salary: 'Competitive Range + Performance',
        manager: 'Head of Growth',
        responsibilities: [
            "Auditing CAC, LTV, and margin efficiency across high-velocity e-commerce and SaaS portfolios.",
            "Codifying programmatic ad-buying rules and algorithmic budget triage with engineering teams.",
            "Translating executive client P&L objectives into deterministic growth experiments."
        ],
        description: 'Bridge high-level financial strategy with autonomous ad algorithms. Drive mathematical net profit growth.'
    }
];

const internships = [
    // AI & ML
    {
        id: 1,
        title: 'AI Research Intern',
        dept: 'AI & ML',
        loc: 'Remote',
        type: 'Technical',
        duration: '6 Months',
        manager: 'Lead AI Scientist',
        responsibilities: [
            "Researching and implementing state-of-the-art transformer architectures.",
            "Benchmarking multi-modal models for enterprise logic.",
            "Assisting in the development of autonomous reasoning protocols."
        ]
    },
    {
        id: 2,
        title: 'Neural Network / ML Intern',
        dept: 'AI & ML',
        loc: 'Bengaluru',
        type: 'Technical',
        duration: '6 Months',
        manager: 'Neural Systems Architect',
        responsibilities: [
            "Optimizing neural scale training pipelines.",
            "Fine-tuning billion-parameter models for specific domain niches.",
            "Implementing advanced quantization techniques for edge deployment."
        ]
    },
    {
        id: 3,
        title: 'Data Science Intern',
        dept: 'AI & ML',
        loc: 'Hybrid',
        type: 'Technical',
        duration: '4 Months',
        manager: 'Head of Data Intelligence',
        responsibilities: [
            "Building predictive revenue models using historical enterprise data.",
            "Synthesizing complex datasets into actionable growth insights.",
            "Automating ETL pipelines for real-time telemetry."
        ]
    },
    {
        id: 4,
        title: 'Automation & AI Tools Intern',
        dept: 'AI & ML',
        loc: 'Remote',
        type: 'Technical',
        duration: '3 Months',
        manager: 'Automation Lead',
        responsibilities: [
            "Developing custom AI agents for internal workflow optimization.",
            "Integrating LLM-based tools into the existing CRM infrastructure.",
            "Mapping business processes for autonomous execution."
        ]
    },

    // AR/VR & Metaverse
    {
        id: 5,
        title: 'Spatial UX Intern',
        dept: 'AR/VR',
        loc: 'Hybrid',
        type: 'Design',
        duration: '6 Months',
        manager: 'Spatial Design Lead',
        responsibilities: [
            "Designing 3D interfaces for spatial computing environments.",
            "Researching intuitive gesture-based interaction patterns.",
            "Prototyping AR overlays for complex industrial workflows."
        ]
    },
    {
        id: 6,
        title: 'Metaverse World Intern',
        dept: 'AR/VR',
        loc: 'Remote',
        type: 'Creative',
        duration: '6 Months',
        manager: 'World Architect',
        responsibilities: [
            "Building high-fidelity environments in Unreal Engine 5.",
            "Implementing spatial audio experiences for virtual commerce hubs.",
            "Optimizing 3D assets for real-time multiplayer interaction."
        ]
    },
    {
        id: 7,
        title: 'AR Interface Intern',
        dept: 'AR/VR',
        loc: 'Remote',
        type: 'Technical',
        duration: '4 Months',
        manager: 'Core Systems Engineer',
        responsibilities: [
            "Developing real-time tracking algorithms for AR devices.",
            "Integrating cloud-spatial anchors for persistent digital objects.",
            "Refining hand-tracking latency for high-precision interactions."
        ]
    },
    {
        id: 8,
        title: '3D Content Intern',
        dept: 'AR/VR',
        loc: 'Bengaluru',
        type: 'Creative',
        duration: '3 Months',
        manager: 'Senior Artist',
        responsibilities: [
            "Modeling and texturing premium assets for virtual showrooms.",
            "Developing procedural shaders for hyper-realistic materials.",
            "Implementing physics-based animations for spatial assets."
        ]
    },

    // Engineering
    {
        id: 9,
        title: 'Frontend Systems Intern',
        dept: 'Engineering',
        loc: 'Remote',
        type: 'Technical',
        duration: '4 Months',
        manager: 'Frontend Principal',
        responsibilities: [
            "Building high-performance dashboards using Next.js and React 19.",
            "Implementing complex Framer Motion animations for data density.",
            "Ensuring pixel-perfect responsive execution across all viewports."
        ]
    },
    {
        id: 10,
        title: 'Backend Scale Intern',
        dept: 'Engineering',
        loc: 'Remote',
        type: 'Technical',
        duration: '6 Months',
        manager: 'Infrastructure Architect',
        responsibilities: [
            "Optimizing Postgres query performance for high-concurrency loops.",
            "Designing scalable API microservices to handle global traffic.",
            "Implementing robust security protocols and authentication layers."
        ]
    },
    {
        id: 11,
        title: 'Full Stack Node Intern',
        dept: 'Engineering',
        loc: 'Hybrid',
        type: 'Technical',
        duration: '4 Months',
        manager: 'Full Stack Lead',
        responsibilities: [
            "Developing end-to-end features for the Command Center dashboard.",
            "Bridging AI services with user-facing frontend interfaces.",
            "Maintaining 99.9% uptime for critical business operations."
        ]
    },
    {
        id: 12,
        title: 'Cloud Infrastructure Intern',
        dept: 'Engineering',
        loc: 'Remote',
        type: 'Technical',
        duration: '6 Months',
        manager: 'DevOps Lead',
        responsibilities: [
            "Managing Vercel and AWS deployments for global scale.",
            "Automating CI/CD pipelines for instant protocol rollout.",
            "Monitoring real-time telemetry for system-wide health."
        ]
    },

    // Creative Lab
    {
        id: 13,
        title: 'Motion Graphics Intern',
        dept: 'Creative Lab',
        loc: 'Remote',
        type: 'Creative',
        duration: '4 Months',
        manager: 'Creative Director',
        responsibilities: [
            "Crafting premium orbital animations for the ApexOne brand.",
            "Designing dynamic UI transitions for the digital ecosystem.",
            "Creating high-impact social assets for expansion protocols."
        ]
    },
    {
        id: 14,
        title: 'Visual Identity / Graphic Design Intern',
        dept: 'Creative Lab',
        loc: 'Remote',
        type: 'Creative',
        duration: '3 Months',
        manager: 'Brand Architect',
        responsibilities: [
            "Evolving the ApexOne design language for the 2026 era.",
            "Curating visual tokens for product interfaces and marketing.",
            "Defining typography and color standards for global dominance."
        ]
    },
    {
        id: 15,
        title: 'Cinematic / Editorial Video Intern',
        dept: 'Creative Lab',
        loc: 'Bengaluru',
        type: 'Creative',
        duration: '6 Months',
        manager: 'Executive Producer',
        responsibilities: [
            "Editing high-fidelity brand films and cinematic shorts.",
            "Sound design for immersive metaverse experiences.",
            "Directing visual storytelling for enterprise-level audits."
        ]
    }
];

const JOB_FILTERS = ['All', 'AI Engineering', 'Engineering', 'Growth & Strategy'];
const INTERN_TRACKS = ['All', 'AI & ML', 'AR/VR', 'Engineering', 'Creative Lab'];

function Chevron({ open }: { open: boolean }) {
    return (
        <svg viewBox="0 0 16 16" className={`w-4 h-4 shrink-0 text-ink-soft transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden>
            <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function JobRow({ job, open, onToggle }: { job: (typeof jobs)[number]; open: boolean; onToggle: () => void }) {
    return (
        <div className="border-b border-line">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                className="w-full grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,2.2fr)_1fr_1fr_1fr_auto] gap-x-6 gap-y-1 items-center py-7 text-left group"
            >
                <span className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink group-hover:text-link transition-colors">{job.title}</span>
                <span className="md:hidden row-start-1 col-start-2"><Chevron open={open} /></span>
                <span className="text-[15px] text-ink-soft">{job.department}</span>
                <span className="text-[15px] text-ink-soft">{job.level}</span>
                <span className="text-[15px] text-ink-soft">{job.location}</span>
                <span className="hidden md:block"><Chevron open={open} /></span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 pb-10">
                            <div className="lg:col-span-4">
                                <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-card">
                                    <Image src={job.image} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 400px" />
                                </div>
                            </div>
                            <div className="lg:col-span-8">
                                <p className="text-lg text-ink leading-relaxed">{job.description}</p>
                                <h4 className="mt-7 text-sm font-semibold text-ink">Mission Brief</h4>
                                <ul className="mt-3 border-t border-line">
                                    {job.responsibilities.map((r) => (
                                        <li key={r} className="py-3 border-b border-line text-[15px] text-ink-soft leading-relaxed">{r}</li>
                                    ))}
                                </ul>
                                <dl className="mt-6 grid sm:grid-cols-2 gap-4 text-[15px]">
                                    <div>
                                        <dt className="text-ink-soft">Reports to</dt>
                                        <dd className="font-semibold text-ink">{job.manager}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-ink-soft">Compensation</dt>
                                        <dd className="font-semibold text-ink">{job.salary}</dd>
                                    </div>
                                </dl>
                                <Link href="/contact" prefetch={false} className="btn-apex mt-8">Apply Node</Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function CareersClient() {
    const [filter, setFilter] = useState('All');
    const [track, setTrack] = useState('All');
    const [showAllInterns, setShowAllInterns] = useState(false);
    const [selectedIntern, setSelectedIntern] = useState<number | null>(null);
    const [openJob, setOpenJob] = useState<string | null>(null);

    const filteredJobs = filter === 'All' ? jobs : jobs.filter((j) => j.department === filter);
    const trackInterns = track === 'All' ? internships : internships.filter((i) => i.dept === track);
    const visibleInterns = showAllInterns || track !== 'All' ? trackInterns : trackInterns.slice(0, 6);

    return (
        <SiteShell>
            <PageHero
                label="Protocol Expansion 2026"
                palette={['#a78bfa', '#22d3ee']}
                title={<>Engineering <br /><span className="text-duo">Dominance.</span></>}
                subtitle="ApexOne is a strategic infrastructure hub. We are curating the world's most capable creative and technical nodes."
            >
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a href="#open-roles" className="btn-apex">Open Protocols</a>
                    <a href="#internships" className="btn-ghost">Neural Internships</a>
                </div>
            </PageHero>

            {/* Culture image band */}
            <section className="tone-light pb-8">
                <div className="shell max-w-6xl">
                    <Reveal>
                        <figure>
                            <div className="relative aspect-[21/9] rounded-[20px] overflow-hidden bg-card">
                                <Image src="/careers-hero-new.png" alt="ApexOne Ecosystem" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 1100px" />
                            </div>
                            <figcaption className="mt-5 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink max-w-2xl">
                                Where the world&apos;s most capable nodes build what comes next.
                            </figcaption>
                        </figure>
                    </Reveal>
                </div>
            </section>

            {/* Chapter I — Direct Admissions */}
            <section id="open-roles" className="tone-grey chapter scroll-mt-20">
                <div className="shell">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <ChapterHeading chapter="01" label="Open Protocols" align="left" title="Direct Admissions." />
                        <TextTabs id="roles" label="Filter roles" options={JOB_FILTERS} value={filter} onChange={setFilter} />
                    </div>
                    <div className="mt-14 border-t-2 border-ink">
                        <div className="hidden md:grid grid-cols-[minmax(0,2.2fr)_1fr_1fr_1fr_auto] gap-x-6 py-3 border-b border-line text-[13px] text-ink-soft">
                            <span>Role</span><span>Team</span><span>Level</span><span>Location</span><span className="w-4" />
                        </div>
                        {filteredJobs.map((job) => (
                            <JobRow key={job.id} job={job} open={openJob === job.id} onToggle={() => setOpenJob(openJob === job.id ? null : job.id)} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Chapter II — Neural Internships */}
            <section id="internships" className="tone-light chapter scroll-mt-20">
                <div className="shell">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <ChapterHeading chapter="02" label="Fellowship Program" align="left" title="Neural Internships." />
                        <TextTabs id="tracks" label="Filter internship tracks" options={INTERN_TRACKS} value={track} onChange={setTrack} />
                    </div>

                    <ul className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t-2 border-ink">
                        {visibleInterns.map((intern) => {
                            const open = selectedIntern === intern.id;
                            return (
                                <li key={intern.id} className="py-7 border-b border-line flex flex-col">
                                    <p className="text-[13px] text-ink-soft">
                                        {intern.dept} · {intern.duration} · {intern.loc}
                                    </p>
                                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.015em] text-ink">{intern.title}</h3>
                                    <p className="mt-1 text-[15px] text-ink-soft">{intern.type} track · Managed by {intern.manager}</p>
                                    <AnimatePresence initial={false}>
                                        {open && (
                                            <motion.ul
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-2"
                                            >
                                                {intern.responsibilities.map((r) => (
                                                    <li key={r} className="text-[15px] text-ink leading-relaxed pl-4 border-l-2 border-line">{r}</li>
                                                ))}
                                            </motion.ul>
                                        )}
                                    </AnimatePresence>
                                    <div className="mt-5 flex items-center gap-6 text-[15px]">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedIntern(open ? null : intern.id)}
                                            aria-expanded={open}
                                            className="flex items-center gap-1.5 text-ink-soft hover:text-ink"
                                        >
                                            {open ? 'Hide details' : 'Details'} <Chevron open={open} />
                                        </button>
                                        <Link href="/contact" prefetch={false} className="link-arrow">Submit Application ›</Link>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    {track === 'All' && (
                        <div className="mt-10 text-center">
                            <button type="button" onClick={() => setShowAllInterns(!showAllInterns)} className="btn-ghost">
                                {showAllInterns ? 'Show Fewer Roles ↑' : `View All ${internships.length} Roles →`}
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Finale */}
            <section className="tone-dark chapter">
                <div className="shell text-center">
                    <Reveal>
                        <h2 className="text-6xl sm:text-8xl md:text-[9rem] font-bold tracking-[-0.05em] leading-[0.9] text-ink">
                            Sovereign <br />
                            <span className="text-duo">Expansion.</span>
                        </h2>
                        <p className="mt-10 text-xl sm:text-2xl text-mist max-w-3xl mx-auto">
                            Establishing the next nodes for universal intelligence.
                        </p>
                        <Link href="/contact" prefetch={false} className="btn-apex mt-12">
                            Initialize Admission
                        </Link>
                    </Reveal>
                </div>
            </section>
        </SiteShell>
    );
}
