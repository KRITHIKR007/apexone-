'use client';

import { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';

/**
 * The architecture as a motion graphic: one field of particles that never stops moving,
 * and morphs from scene to scene as the reader scrolls.
 *
 *   0  scattered data          → condenses into one signal
 *   1  the signal              → a single bright point
 *   2  CIIP Enclave            → a rotating gyroscope vault of orbits around a sealed core
 *   3  Golden Goose            → noisy streams that snap into an ordered, rising ledger
 *   4  Growth OS               → spiral swarms streaming out to every channel
 *   5  Net profit              → everything flows along one rising line
 */

type RGB = readonly [number, number, number];
const WHITE: RGB = [245, 245, 247];
const BLUE: RGB = [41, 151, 255];
const ORANGE: RGB = [255, 159, 10];
const GREEN: RGB = [48, 209, 88];

/** Scroll windows in which the field morphs from form n to form n+1. */
const MORPHS: [number, number][] = [
    [0.0, 0.08],
    [0.08, 0.13],
    [0.3, 0.36],
    [0.53, 0.59],
    [0.75, 0.81],
];
const LEDGER_ORDER: [number, number] = [0.38, 0.47];

const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a: number, b: number, x: number) => {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
};
const frac = (x: number) => x - Math.floor(x);

function rng(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

interface Particle {
    s1: number;
    s2: number;
    s3: number;
    s4: number;
    delay: number;
}

// one particle state: x, y, r, g, b, alpha, size
type State = [number, number, number, number, number, number, number];

export default function MotionField({ progress, className = '' }: { progress: MotionValue<number>; className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let w = 0;
        let h = 0;
        let cx = 0;
        let cy = 0;
        let R = 0;
        let particles: Particle[] = [];
        let ledger: [number, number][] = [];
        let raf = 0;
        let visible = false;
        let t = 0;
        let last = performance.now();

        const build = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            w = rect.width;
            h = rect.height;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const mobile = w < 768;
            cx = w / 2;
            cy = h * (mobile ? 0.68 : 0.64);
            R = Math.min(w * (mobile ? 0.4 : 0.3), h * (mobile ? 0.22 : 0.28));

            const n = mobile ? 420 : 820;
            const rand = rng(7);
            particles = Array.from({ length: n }, () => ({ s1: rand(), s2: rand(), s3: rand(), s4: rand(), delay: rand() * 0.35 }));

            // ledger: rising columns that use every particle exactly once
            const cols = mobile ? 16 : 26;
            const weights = Array.from({ length: cols }, (_, c) => 0.18 + Math.pow(c / (cols - 1), 1.7));
            const total = weights.reduce((a, b) => a + b, 0);
            const caps = weights.map((wt) => Math.max(2, Math.floor((wt / total) * n)));
            let spare = n - caps.reduce((a, b) => a + b, 0);
            for (let c = cols - 1; spare > 0; c = c === 0 ? cols - 1 : c - 1, spare--) caps[c]++;
            const width = Math.min(w * 0.78, 980);
            const colGap = width / (cols - 1);
            const maxCap = Math.max(...caps);
            const rowGap = Math.min(8, (R * 1.6 * 2) / maxCap);
            const base = cy + R * 0.85;
            ledger = [];
            caps.forEach((cap, c) => {
                const perRow = 2;
                for (let k = 0; k < cap; k++) {
                    const row = Math.floor(k / perRow);
                    const lane = k % 2 ? 2.4 : -2.4;
                    ledger.push([cx - width / 2 + c * colGap + lane, base - row * rowGap]);
                }
            });
        };

        /** Where particle i sits in form f at time t. */
        const form = (f: number, i: number, p: number, out: State) => {
            const q = particles[i];
            switch (f) {
                case 0: {
                    // scattered data, drifting
                    out[0] = (q.s1 - 0.5) * w * 1.05 + Math.sin(t * 0.3 + q.s3 * 6.28) * 14;
                    out[1] = (q.s2 - 0.5) * h * 0.95 + h * 0.08 + Math.cos(t * 0.25 + q.s4 * 6.28) * 14;
                    out[0] += cx;
                    out[1] += cy - h * 0.14;
                    setColor(out, WHITE, 0.18 + q.s3 * 0.35, 1 + q.s4 * 1.1);
                    return;
                }
                case 1: {
                    // one signal
                    const a = q.s1 * 6.28 + t * 2;
                    const r = q.s2 * 5;
                    out[0] = cx + Math.cos(a) * r;
                    out[1] = cy + Math.sin(a) * r;
                    setColor(out, WHITE, 0.9, 1.4);
                    return;
                }
                case 2: {
                    // CIIP Enclave: gyroscope vault
                    if (i < 30) {
                        const a = q.s1 * 6.28 + t * 3;
                        const r = q.s2 * R * 0.07;
                        out[0] = cx + Math.cos(a) * r;
                        out[1] = cy + Math.sin(a) * r;
                        setColor(out, WHITE, 1, 1.8);
                        return;
                    }
                    const g = i % 4;
                    let x: number;
                    let y: number;
                    let z: number;
                    if (g < 3) {
                        const rr = R * (0.62 + g * 0.2);
                        const th = q.s1 * 6.28 + t * (0.35 + g * 0.12) * (g % 2 ? -1 : 1);
                        const tx = (68 + g * 9) * (Math.PI / 180);
                        const tz = (g * 62 + t * 6) * (Math.PI / 180);
                        const x0 = rr * Math.cos(th);
                        const y0 = rr * Math.sin(th) * Math.cos(tx);
                        z = rr * Math.sin(th) * Math.sin(tx);
                        x = x0 * Math.cos(tz) - y0 * Math.sin(tz);
                        y = x0 * Math.sin(tz) + y0 * Math.cos(tz);
                    } else {
                        // inner sphere shell (fibonacci), slowly turning
                        const k = q.s1;
                        const phi = Math.acos(1 - 2 * k);
                        const th = i * 2.39996 + t * 0.4;
                        const rr = R * 0.34;
                        const x0 = rr * Math.sin(phi) * Math.cos(th);
                        const z0 = rr * Math.sin(phi) * Math.sin(th);
                        x = x0;
                        y = rr * Math.cos(phi);
                        z = z0;
                    }
                    const persp = 1 / (1 - z / (R * 4));
                    out[0] = cx + x * persp;
                    out[1] = cy + y * persp;
                    const depth = clamp((z / R + 1) / 2);
                    setColor(out, g === 3 ? WHITE : BLUE, 0.25 + depth * 0.7, (0.9 + depth * 1.3) * (g === 3 ? 0.9 : 1));
                    return;
                }
                case 3: {
                    // Golden Goose: noise → reconciled ledger
                    const order = smooth(LEDGER_ORDER[0] + q.delay * 0.06, LEDGER_ORDER[1] + q.delay * 0.06, p);
                    const W = Math.min(w * 0.9, 1100);
                    const band = i % 4;
                    const xr = frac(q.s1 + t * (0.035 + q.s2 * 0.04));
                    const nx = cx - W / 2 + xr * W;
                    const ny = cy + (band - 1.5) * R * 0.42 + Math.sin(xr * 18 + q.s3 * 6.28 + t * 2) * 10 * (1 - xr * 0.5);
                    const [lx, ly] = ledger[i] ?? [cx, cy];
                    const shimmer = Math.sin(t * 2 + q.s4 * 6.28) * 0.6;
                    out[0] = nx + (lx - nx) * order;
                    out[1] = ny + (ly + shimmer - ny) * order;
                    setColor(out, ORANGE, 0.35 + order * 0.6, 1.1 + order * 0.6);
                    return;
                }
                case 4: {
                    // Growth OS: spiral swarms to every channel
                    const arms = 7;
                    const arm = i % arms;
                    const u = frac(q.s1 + t * (0.12 + q.s2 * 0.1));
                    const a = (arm / arms) * 6.28 + u * 1.5 + t * 0.08;
                    const rr = R * (0.08 + u * 1.25) + (q.s3 - 0.5) * 10;
                    out[0] = cx + Math.cos(a) * rr * 1.25;
                    out[1] = cy + Math.sin(a) * rr * 0.78;
                    setColor(out, GREEN, Math.sin(u * Math.PI) * 0.9 + 0.05, 1 + (1 - u) * 1.2);
                    return;
                }
                default: {
                    // net profit: everything flows along one rising line
                    const W = Math.min(w * 0.82, 1080);
                    const base = cy + R * 0.95;
                    const H = R * 1.75;
                    const curve = (u: number) => Math.pow(u, 2.3);
                    if (i % 10 < 7) {
                        const u = frac(q.s1 + t * 0.045);
                        out[0] = cx - W / 2 + u * W;
                        out[1] = base - curve(u) * H + (q.s2 - 0.5) * 3;
                        setColor(out, WHITE, 0.55 + u * 0.45, 1.2 + u * 0.8);
                    } else {
                        const u = q.s1;
                        out[0] = cx - W / 2 + u * W;
                        out[1] = base - curve(u) * H * q.s2 + Math.sin(t + q.s3 * 6.28) * 2;
                        setColor(out, WHITE, 0.1 + q.s2 * 0.12, 1);
                    }
                }
            }
        };

        const setColor = (out: State, c: RGB, a: number, s: number) => {
            out[2] = c[0];
            out[3] = c[1];
            out[4] = c[2];
            out[5] = a;
            out[6] = s;
        };

        const A: State = [0, 0, 0, 0, 0, 0, 0];
        const B: State = [0, 0, 0, 0, 0, 0, 0];

        const draw = () => {
            const p = progress.get();
            let j = 0;
            for (let m = 0; m < MORPHS.length; m++) if (p >= MORPHS[m][0]) j = m;
            const [s, e] = MORPHS[j];
            const k = p < 0 ? 0 : smooth(s, e, p);
            const fa = j;
            const fb = j + 1;
            const weight = (f: number) => (fa === f ? 1 - k : 0) + (fb === f ? k : 0);

            ctx.clearRect(0, 0, w, h);

            // soft core light behind the signal (scenes 1–4)
            const core = weight(1) + weight(2) + weight(3) * 0.4 + weight(4);
            if (core > 0.01) {
                const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.9);
                const tint = weight(4) > 0.5 ? '48,209,88' : weight(3) > 0.5 ? '255,159,10' : '41,151,255';
                g.addColorStop(0, `rgba(${tint},${0.16 * core})`);
                g.addColorStop(1, `rgba(${tint},0)`);
                ctx.fillStyle = g;
                ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
            }

            ctx.globalCompositeOperation = 'lighter';
            for (let i = 0; i < particles.length; i++) {
                const q = particles[i];
                const ki = smooth(q.delay, q.delay + 0.65, k);
                form(fa, i, p, A);
                if (ki > 0) form(fb, i, p, B);
                const x = ki > 0 ? A[0] + (B[0] - A[0]) * ki : A[0];
                const y = ki > 0 ? A[1] + (B[1] - A[1]) * ki : A[1];
                const r = ki > 0 ? A[2] + (B[2] - A[2]) * ki : A[2];
                const gg = ki > 0 ? A[3] + (B[3] - A[3]) * ki : A[3];
                const b = ki > 0 ? A[4] + (B[4] - A[4]) * ki : A[4];
                const a = ki > 0 ? A[5] + (B[5] - A[5]) * ki : A[5];
                const sz = ki > 0 ? A[6] + (B[6] - A[6]) * ki : A[6];
                if (a < 0.02) continue;
                ctx.fillStyle = `rgba(${r | 0},${gg | 0},${b | 0},${a.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(x, y, sz, 0, 6.2832);
                ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over';

            // Growth OS channel nodes pulse at the ends of the swarms
            const go = weight(4);
            if (go > 0.02) {
                for (let arm = 0; arm < 7; arm++) {
                    const a = (arm / 7) * 6.28 + 1.5 + t * 0.08;
                    const rr = R * 1.33;
                    const x = cx + Math.cos(a) * rr * 1.25;
                    const y = cy + Math.sin(a) * rr * 0.78;
                    const pulse = frac(t * 0.6 + arm / 7);
                    ctx.strokeStyle = `rgba(48,209,88,${(0.5 * (1 - pulse) * go).toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.arc(x, y, 4 + pulse * 14, 0, 6.2832);
                    ctx.stroke();
                    ctx.fillStyle = `rgba(48,209,88,${go.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.arc(x, y, 3, 0, 6.2832);
                    ctx.fill();
                }
            }

            // the profit line's leading point
            const np = weight(5);
            if (np > 0.02) {
                const W = Math.min(w * 0.82, 1080);
                const x = cx + W / 2;
                const y = cy + R * 0.95 - R * 1.75;
                const pulse = frac(t * 0.5);
                ctx.strokeStyle = `rgba(245,245,247,${(0.45 * (1 - pulse) * np).toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(x, y, 5 + pulse * 22, 0, 6.2832);
                ctx.stroke();
                ctx.fillStyle = `rgba(245,245,247,${np.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(x, y, 4.5, 0, 6.2832);
                ctx.fill();
            }
        };

        const loop = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (!reduce) t += dt;
            draw();
            if (visible) raf = requestAnimationFrame(loop);
        };

        build();
        draw();

        const ro = new ResizeObserver(() => {
            build();
            draw();
        });
        ro.observe(canvas);
        const io = new IntersectionObserver(([entry]) => {
            const was = visible;
            visible = entry.isIntersecting;
            if (visible && !was) {
                last = performance.now();
                raf = requestAnimationFrame(loop);
            }
        });
        io.observe(canvas);
        const unsub = progress.on('change', () => {
            if (!visible) draw();
        });

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            unsub();
        };
    }, [progress]);

    return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
