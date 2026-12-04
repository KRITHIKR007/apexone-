'use client';

import { useEffect, useRef } from 'react';

const GAP = 26; // grid pitch, px
const SPEED = 0.42; // ring speed, px per ms
const LIFE = 2000; // ms a ring lives
const BAND = 30; // ring thickness, px
const MAX_WAVES = 10;

interface Wave {
    x: number;
    y: number;
    t0: number;
    amp: number;
}

/**
 * The hero's cursor ripple. A quiet field of points sits behind the headline;
 * moving the cursor drops rings into it like a fingertip on still water, and a
 * click sends a deeper wave. Monochrome, drawn in the page's ink colour, so it
 * reads correctly in both light and dark appearance.
 */
export default function RippleField({ className = '' }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const host = canvas?.parentElement;
        if (!canvas || !host) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let w = 0;
        let h = 0;
        let dpr = 1;
        let ink = '29,29,31';
        const waves: Wave[] = [];
        const pointer = { x: -9999, y: -9999, on: false };
        let last = { x: -9999, y: -9999, t: 0 };
        let raf = 0;
        let running = false;
        let visible = true;

        const readInk = () => {
            const c = getComputedStyle(host).color; // rgb(r, g, b)
            const m = c.match(/\d+(\.\d+)?/g);
            if (m) ink = `${m[0]},${m[1]},${m[2]}`;
        };

        const resize = () => {
            const r = host.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width;
            h = r.height;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            draw(performance.now());
        };

        const draw = (now: number) => {
            ctx.clearRect(0, 0, w, h);
            // drop finished rings
            for (let i = waves.length - 1; i >= 0; i--) if (now - waves[i].t0 > LIFE) waves.splice(i, 1);

            // faint rings on the surface
            for (const wv of waves) {
                const age = Math.max(0, now - wv.t0) / LIFE;
                const R = Math.max(0, now - wv.t0) * SPEED;
                ctx.beginPath();
                ctx.arc(wv.x, wv.y, R, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(${ink},${0.09 * wv.amp * (1 - age) ** 2})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }

            const cols = Math.ceil(w / GAP) + 1;
            const rows = Math.ceil(h / GAP) + 1;
            const ox = (w - (cols - 1) * GAP) / 2;
            const oy = (h - (rows - 1) * GAP) / 2;

            for (let j = 0; j < rows; j++) {
                for (let i = 0; i < cols; i++) {
                    const bx = ox + i * GAP;
                    const by = oy + j * GAP;
                    let dx = 0;
                    let dy = 0;
                    let lift = 0;
                    for (const wv of waves) {
                        const vx = bx - wv.x;
                        const vy = by - wv.y;
                        const d = Math.hypot(vx, vy) || 1;
                        const age = Math.max(0, now - wv.t0) / LIFE;
                        const R = Math.max(0, now - wv.t0) * SPEED;
                        const k = (d - R) / BAND;
                        if (k < -3 || k > 3) continue;
                        // a single crest with a trailing trough, fading with age
                        const crest = Math.exp(-k * k) * Math.cos(k * 1.6) * wv.amp * (1 - age) ** 2;
                        dx += (vx / d) * crest * 7;
                        dy += (vy / d) * crest * 7;
                        lift += Math.max(0, crest);
                    }
                    // a soft pool of light under the cursor
                    if (pointer.on) {
                        const pd = Math.hypot(bx - pointer.x, by - pointer.y);
                        if (pd < 160) lift += (1 - pd / 160) * 0.45;
                    }
                    const a = Math.min(0.75, 0.11 + lift * 0.55);
                    const r = 0.9 + Math.min(1.1, lift * 1.2);
                    ctx.beginPath();
                    ctx.arc(bx + dx, by + dy, r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${ink},${a})`;
                    ctx.fill();
                }
            }
        };

        const loop = (now: number) => {
            draw(now);
            if (visible && (waves.length || pointer.on)) raf = requestAnimationFrame(loop);
            else running = false;
        };

        const wake = () => {
            if (reduce || running || !visible) return;
            running = true;
            raf = requestAnimationFrame(loop);
        };

        const local = (e: PointerEvent) => {
            const r = host.getBoundingClientRect();
            return { x: e.clientX - r.left, y: e.clientY - r.top };
        };

        const drop = (x: number, y: number, amp: number) => {
            waves.push({ x, y, t0: performance.now(), amp });
            if (waves.length > MAX_WAVES) waves.shift();
        };

        const onMove = (e: PointerEvent) => {
            const p = local(e);
            pointer.x = p.x;
            pointer.y = p.y;
            pointer.on = true;
            const now = performance.now();
            const travelled = Math.hypot(p.x - last.x, p.y - last.y);
            if (travelled > 70 || (travelled > 18 && now - last.t > 140)) {
                drop(p.x, p.y, Math.min(1, 0.45 + travelled / 260));
                last = { x: p.x, y: p.y, t: now };
            }
            wake();
        };
        const onLeave = () => {
            pointer.on = false;
            wake();
        };
        const onDown = (e: PointerEvent) => {
            const p = local(e);
            drop(p.x, p.y, 1.6);
            wake();
        };

        readInk();
        resize();

        const ro = new ResizeObserver(resize);
        ro.observe(host);
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) wake();
        });
        io.observe(host);
        const mo = new MutationObserver(() => {
            readInk();
            draw(performance.now());
        });
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        host.addEventListener('pointermove', onMove, { passive: true });
        host.addEventListener('pointerleave', onLeave);
        host.addEventListener('pointerdown', onDown, { passive: true });

        // one gentle opening ripple from the centre
        if (!reduce) {
            const t = window.setTimeout(() => {
                drop(w / 2, h * 0.46, 1.2);
                wake();
            }, 900);
            return () => {
                window.clearTimeout(t);
                cleanup();
            };
        }
        return cleanup;

        function cleanup() {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            mo.disconnect();
            host!.removeEventListener('pointermove', onMove);
            host!.removeEventListener('pointerleave', onLeave);
            host!.removeEventListener('pointerdown', onDown);
        }
    }, []);

    return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`} />;
}
