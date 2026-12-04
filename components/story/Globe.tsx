'use client';

import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

export interface GlobeLocation {
    id: string;
    lat: number;
    lon: number;
}

interface GlobeProps {
    locations: GlobeLocation[];
    /** id of the location to turn toward; null lets the globe drift */
    focus?: string | null;
    /** id of the hub that arcs connect from */
    hub?: string;
    className?: string;
}

const toAngles = (lat: number, lon: number): [number, number] => [
    Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2),
    (lat * Math.PI) / 180,
];

/** A real, rotating dotted Earth (WebGL via cobe) with office markers and live arcs from the hub. */
export default function Globe({ locations, focus = null, hub, className = '' }: GlobeProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const focusRef = useRef<string | null>(focus);
    const drag = useRef<{ x: number; y: number } | null>(null);
    const offset = useRef({ phi: 0, theta: 0 });

    useEffect(() => {
        focusRef.current = focus;
    }, [focus]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let size = canvas.offsetWidth;

        const hubLoc = locations.find((l) => l.id === hub) ?? locations[0];
        const [startPhi, startTheta] = toAngles(hubLoc.lat, hubLoc.lon);
        let phi = startPhi;
        let theta = startTheta * 0.6;
        let t = 0;

        let globe: ReturnType<typeof createGlobe>;
        try {
            globe = createGlobe(canvas, {
                devicePixelRatio: dpr,
                width: size * dpr,
                height: size * dpr,
                phi,
                theta,
                dark: 1,
                diffuse: 1.4,
                mapSamples: 20000,
                mapBrightness: 5.5,
                mapBaseBrightness: 0.02,
                baseColor: [0.22, 0.22, 0.25],
                markerColor: [0.16, 0.59, 1],
                glowColor: [0.12, 0.13, 0.16],
                markers: locations.map((l) => ({ location: [l.lat, l.lon], size: l.id === hubLoc.id ? 0.07 : 0.05, id: l.id })),
                arcs: locations
                    .filter((l) => l.id !== hubLoc.id)
                    .map((l) => ({ from: [hubLoc.lat, hubLoc.lon], to: [l.lat, l.lon], id: `${hubLoc.id}-${l.id}` })),
                arcColor: [0.16, 0.59, 1],
                arcWidth: 0.6,
                arcHeight: 0.25,
                markerElevation: 0.01,
                opacity: 0.95,
            });
        } catch {
            return;
        }

        let raf = 0;
        let running = false;
        const frame = () => {
            t += 1 / 60;
            const target = locations.find((l) => l.id === focusRef.current);
            if (target) {
                const [tp, tt] = toAngles(target.lat, target.lon);
                // shortest path around the sphere
                let dp = tp - phi;
                dp = Math.atan2(Math.sin(dp), Math.cos(dp));
                phi += dp * 0.08;
                theta += (tt * 0.6 - theta) * 0.08;
            } else if (!drag.current && !reduce) {
                phi += 0.0022;
                theta += (startTheta * 0.6 - theta) * 0.02;
            }
            const pulse = (t * 0.35) % 1.4;
            globe.update({
                phi: phi + offset.current.phi,
                theta: Math.max(-0.6, Math.min(0.9, theta + offset.current.theta)),
                width: size * dpr,
                height: size * dpr,
                arcs: locations
                    .filter((l) => l.id !== hubLoc.id)
                    .map((l) => ({
                        from: [hubLoc.lat, hubLoc.lon] as [number, number],
                        to: [l.lat, l.lon] as [number, number],
                        id: `${hubLoc.id}-${l.id}`,
                        progress: [Math.max(0, pulse - 0.4), Math.min(1, pulse)] as [number, number],
                    })),
            });
            if (running) raf = requestAnimationFrame(frame);
        };

        const sync = (visible: boolean) => {
            if (visible && !running) {
                running = true;
                raf = requestAnimationFrame(frame);
            } else if (!visible && running) {
                running = false;
                cancelAnimationFrame(raf);
            }
        };
        const io = new IntersectionObserver(([e]) => sync(e.isIntersecting && !document.hidden));
        io.observe(canvas);
        const onVis = () => sync(!document.hidden);
        document.addEventListener('visibilitychange', onVis);
        const onResize = () => {
            size = canvas.offsetWidth;
        };
        window.addEventListener('resize', onResize);
        requestAnimationFrame(() => {
            canvas.style.opacity = '1';
        });

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            document.removeEventListener('visibilitychange', onVis);
            window.removeEventListener('resize', onResize);
            globe.destroy();
        };
    }, [locations, hub]);

    return (
        <div className={`relative aspect-square ${className}`}>
            <canvas
                ref={canvasRef}
                className="w-full h-full opacity-0 transition-opacity duration-1000 cursor-grab active:cursor-grabbing touch-none"
                aria-label="Globe showing ApexOne office locations"
                role="img"
                onPointerDown={(e) => {
                    drag.current = { x: e.clientX, y: e.clientY };
                    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                    if (!drag.current) return;
                    offset.current.phi += (e.clientX - drag.current.x) / 200;
                    offset.current.theta += (e.clientY - drag.current.y) / 400;
                    drag.current = { x: e.clientX, y: e.clientY };
                }}
                onPointerUp={() => {
                    drag.current = null;
                }}
                onPointerCancel={() => {
                    drag.current = null;
                }}
            />
        </div>
    );
}
