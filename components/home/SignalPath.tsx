'use client';

import type { ReactNode } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

/**
 * The architecture told as one journey: a single signal — the client's data —
 * is sealed by CIIP Enclave, made true by Golden Goose, put to work by Growth OS,
 * and finally becomes one line: net profit. Pure line drawing, driven by scroll.
 */

const BLUE = '#2997ff';
const ORANGE = '#ff9f0a';
const GREEN = '#30d158';
const SOFT = '#86868b';

const CX = 600;
const CY = 280;

/** Scroll positions (0–1 of the section) at which each beat of the drawing happens. */
export const SIGNAL_TIMELINE = {
    act: [0.1, 0.33, 0.56],
    live: 0.78,
    finale: 0.9,
};

// ---- geometry (integers only, so server and client render identical markup) ----

const RINGS = [
    { r: 60, label: 'Client-owned weights and data', at: [0.12, 0.17] },
    { r: 105, label: 'Private VPC deployment', at: [0.15, 0.2] },
    { r: 150, label: 'Air-gapped KMS isolation', at: [0.18, 0.23] },
] as const;

const ringPoint = (r: number) => {
    const a = (-40 * Math.PI) / 180;
    return [Math.round(CX + r * Math.cos(a)), Math.round(CY + r * Math.sin(a))] as const;
};

const JITTER = [0, 14, -9, 18, -16, 7, -12, 15, -6, 10, -14];
function noisy(y0: number, seed: number) {
    let d = `M60,${y0}`;
    for (let i = 1; i <= 9; i++) {
        const x = 60 + i * 38;
        const damp = 1 - i / 12;
        d += ` L${x},${Math.round(y0 + JITTER[(i + seed) % JITTER.length] * damp)}`;
    }
    return `${d} C 470,${y0} 520,${CY} ${CX},${CY}`;
}

const SOURCES = [
    { y: 110, label: 'Payment processors' },
    { y: 215, label: 'CRMs' },
    { y: 345, label: 'Ad networks' },
    { y: 450, label: 'Bank deposits' },
].map((s, i) => ({ ...s, d: noisy(s.y, i * 3), at: [0.35 + i * 0.014, 0.42 + i * 0.014] as const }));

const TRUTH_END = 840;

const BRANCHES = [
    { y: 100, label: 'Outbound prospecting' },
    { y: 190, label: 'Autonomous SDR swarms' },
    { y: 280, label: 'Multi-touch qualification' },
    { y: 370, label: 'Inbound qualification' },
    { y: 460, label: 'Live ad spend arbitrage' },
].map((b, i) => ({
    ...b,
    d: `M${TRUTH_END},${CY} C 910,${CY} 920,${b.y} 1000,${b.y}`,
    at: [0.58 + i * 0.012, 0.64 + i * 0.012] as const,
}));

const PROFIT = 'M60,500 C 420,492 690,430 850,310 S 1070,96 1140,70';
const PROFIT_AREA = `${PROFIT} L1140,520 L60,520 Z`;

// ---- primitives ----

function Draw({ p, at, d, stroke, width = 1.5, opacity = 1, dash }: { p: MotionValue<number>; at: readonly [number, number]; d: string; stroke: string; width?: number; opacity?: number; dash?: string }) {
    const pathLength = useTransform(p, [at[0], at[1]], [0, 1]);
    const visible = useTransform(p, [at[0], at[0] + 0.004], [0, opacity]);
    return <motion.path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} style={{ pathLength, opacity: visible }} />;
}

function Show({ p, at, children, className }: { p: MotionValue<number>; at: readonly number[]; children: ReactNode; className?: string }) {
    const out = at.length === 4 ? [0, 1, 1, 0] : [0, 1];
    const opacity = useTransform(p, [...at], out);
    return (
        <motion.g style={{ opacity }} className={className}>
            {children}
        </motion.g>
    );
}

function Label({ x, y, children, anchor = 'start', fill = SOFT }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'end' | 'middle'; fill?: string }) {
    return (
        <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize={13} fontWeight={500} letterSpacing="-0.01em" style={{ fontFamily: 'var(--font-sans)' }}>
            {children}
        </text>
    );
}

export default function SignalPath({ progress: p, className = '' }: { progress: MotionValue<number>; className?: string }) {
    // the whole system quiets down when the profit line takes the stage
    const systemOpacity = useTransform(p, [0.77, 0.81], [1, 0.16]);
    const ringsOpacity = useTransform(p, [0.31, 0.37], [1, 0.28]);
    const sourcesOpacity = useTransform(p, [0.54, 0.6], [1, 0.35]);
    const inboundOpacity = useTransform(p, [0.33, 0.37], [1, 0]);
    const flowOpacity = useTransform(p, [0.64, 0.67], [0, 1]);
    const sealOpacity = useTransform(p, [0.23, 0.25, 0.3, 0.33], [0, 1, 1, 0]);
    const dotScale = useTransform(p, [0.0, 0.03, 0.09, 0.11], [0, 1, 1, 1.25]);
    const areaOpacity = useTransform(p, [0.83, 0.89], [0, 1]);

    return (
        <svg viewBox="0 0 1200 560" className={className} role="img" aria-label="One signal travelling through CIIP Enclave, Golden Goose and Growth OS, becoming net profit">
            <defs>
                <linearGradient id="sig-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f5f5f7" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#f5f5f7" stopOpacity="0" />
                </linearGradient>
            </defs>

            <motion.g style={{ opacity: systemOpacity }}>
                {/* Prologue — the signal arrives */}
                <motion.g style={{ opacity: inboundOpacity }}>
                    <Draw p={p} at={[0.01, 0.08]} d={`M60,${CY} L${CX},${CY}`} stroke="#f5f5f7" width={1} opacity={0.5} />
                    <Show p={p} at={[0.04, 0.07]} className="max-md:hidden">
                        <Label x={60} y={CY - 14}>
                            Your data
                        </Label>
                    </Show>
                </motion.g>

                {/* Act I — CIIP Enclave seals it */}
                <motion.g style={{ opacity: ringsOpacity }}>
                    {RINGS.map((ring) => {
                        const [lx, ly] = ringPoint(ring.r);
                        return (
                            <g key={ring.r}>
                                <Draw p={p} at={ring.at} d={`M${CX},${CY - ring.r} a${ring.r},${ring.r} 0 1,1 0,${ring.r * 2} a${ring.r},${ring.r} 0 1,1 0,-${ring.r * 2}`} stroke={BLUE} width={1.25} />
                                <Show p={p} at={[ring.at[1] - 0.01, ring.at[1] + 0.01, 0.31, 0.34]} className="max-md:hidden">
                                    <circle cx={lx} cy={ly} r={2.5} fill={BLUE} />
                                    <path d={`M${lx},${ly} L790,${ly}`} stroke={BLUE} strokeOpacity={0.35} strokeWidth={1} />
                                    <Label x={800} y={ly + 4}>
                                        {ring.label}
                                    </Label>
                                </Show>
                            </g>
                        );
                    })}
                    <motion.circle cx={CX} cy={CY} r={150} fill="none" stroke={BLUE} strokeWidth={2.5} pathLength={100} className="diagram-sweep" style={{ opacity: sealOpacity }} />
                </motion.g>

                {/* Act II — Golden Goose makes it true */}
                <motion.g style={{ opacity: sourcesOpacity }}>
                    {SOURCES.map((s) => (
                        <g key={s.label}>
                            <Draw p={p} at={s.at} d={s.d} stroke={ORANGE} width={1} opacity={0.55} />
                            <Show p={p} at={[s.at[0], s.at[0] + 0.02]} className="max-md:hidden">
                                <Label x={60} y={s.y - 14}>
                                    {s.label}
                                </Label>
                            </Show>
                        </g>
                    ))}
                </motion.g>
                <Draw p={p} at={[0.45, 0.51]} d={`M${CX},${CY} L${TRUTH_END},${CY}`} stroke={ORANGE} width={2.25} />
                <Show p={p} at={[0.49, 0.52, 0.56, 0.59]} className="max-md:hidden">
                    <Label x={(CX + TRUTH_END) / 2} y={CY - 16} anchor="middle" fill="#f5f5f7">
                        Real-time audited P&amp;L
                    </Label>
                </Show>

                {/* Act III — Growth OS puts it to work */}
                {BRANCHES.map((b) => (
                    <g key={b.label}>
                        <Draw p={p} at={b.at} d={b.d} stroke={GREEN} width={1.25} opacity={0.8} />
                        <motion.path d={b.d} fill="none" stroke={GREEN} strokeWidth={2} pathLength={100} className="diagram-flow" style={{ opacity: flowOpacity }} />
                        <Show p={p} at={[b.at[1] - 0.008, b.at[1] + 0.004]}>
                            <circle cx={1000} cy={b.y} r={4} fill={GREEN} />
                        </Show>
                        <Show p={p} at={[b.at[1] - 0.004, b.at[1] + 0.012]} className="max-md:hidden">
                            <Label x={1014} y={b.y + 4}>
                                {b.label}
                            </Label>
                        </Show>
                    </g>
                ))}

                {/* the protagonist: the signal itself */}
                <motion.g style={{ scale: dotScale, transformOrigin: `${CX}px ${CY}px`, transformBox: 'view-box' }}>
                    <circle cx={CX} cy={CY} r={16} fill="#f5f5f7" opacity={0.08} />
                    <circle cx={CX} cy={CY} r={5} fill="#f5f5f7" />
                </motion.g>
            </motion.g>

            {/* Finale — it all becomes one line */}
            <Show p={p} at={[0.78, 0.8]}>
                <path d="M60,520 L1140,520" stroke="#f5f5f7" strokeOpacity={0.14} strokeWidth={1} />
            </Show>
            <motion.path d={PROFIT_AREA} fill="url(#sig-area)" style={{ opacity: areaOpacity }} />
            <Draw p={p} at={[0.79, 0.87]} d={PROFIT} stroke="#f5f5f7" width={2.5} />
            <Show p={p} at={[0.86, 0.88]}>
                <circle cx={1140} cy={70} r={14} fill="#f5f5f7" opacity={0.1} />
                <circle cx={1140} cy={70} r={5} fill="#f5f5f7" />
                <Label x={1124} y={56} anchor="end" fill="#f5f5f7">
                    Net profit
                </Label>
            </Show>
        </svg>
    );
}
