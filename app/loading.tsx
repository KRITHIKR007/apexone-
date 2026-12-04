/**
 * Preloader — "Apex", an original pixel-art sprite built from the ApexOne mark.
 * It hovers on flapping pixel wings and carries a block that drops into the loading row,
 * one block at a time, while the page assembles.
 */

const P = 4; // one pixel, in SVG units

// the ApexOne triangle as a pixel sprite, with two eyes in its hollow
const BODY = [
    '......XX......',
    '.....XXXX.....',
    '.....XXXX.....',
    '....XXXXXX....',
    '....XX..XX....',
    '...XXX..XXX...',
    '...XX.EE.XX...',
    '..XXX....XXX..',
    '..XXXXXXXXXX..',
    '.XXXXXXXXXXXX.',
];

const WING = ['XX..', 'XXX.', '.XXX', '..XX'];

function pixels(rows: string[], ch: string, ox: number, oy: number, flip = false) {
    const out: { x: number; y: number }[] = [];
    rows.forEach((row, y) =>
        [...row].forEach((c, x) => {
            if (c === ch) out.push({ x: ox + (flip ? row.length - 1 - x : x) * P, y: oy + y * P });
        })
    );
    return out;
}

const BODY_X = 24;
const BODY_Y = 8;

export default function Loading() {
    return (
        <div className="relative z-10 min-h-[100svh] flex items-center justify-center bg-canvas" role="status" aria-live="polite">
            <div className="flex flex-col items-center">
                <svg viewBox="0 0 104 96" className="w-[156px] h-auto text-ink" shapeRendering="crispEdges" aria-hidden="true">
                    <g className="apex-sprite-hover">
                        {/* wings */}
                        <g className="apex-sprite-wing" style={{ transformOrigin: `${BODY_X + 2 * P}px ${BODY_Y + 5 * P}px` }}>
                            {pixels(WING, 'X', BODY_X - 3 * P, BODY_Y + 3 * P, true).map((p, i) => (
                                <rect key={`l${i}`} x={p.x} y={p.y} width={P} height={P} fill="#2997ff" opacity={0.85} />
                            ))}
                        </g>
                        <g className="apex-sprite-wing" style={{ transformOrigin: `${BODY_X + 12 * P}px ${BODY_Y + 5 * P}px` }}>
                            {pixels(WING, 'X', BODY_X + 13 * P, BODY_Y + 3 * P).map((p, i) => (
                                <rect key={`r${i}`} x={p.x} y={p.y} width={P} height={P} fill="#2997ff" opacity={0.85} />
                            ))}
                        </g>
                        {/* body */}
                        {pixels(BODY, 'X', BODY_X, BODY_Y).map((p, i) => (
                            <rect key={`b${i}`} x={p.x} y={p.y} width={P} height={P} fill="currentColor" />
                        ))}
                        <g className="apex-sprite-blink" style={{ transformOrigin: `52px ${BODY_Y + 6 * P + 2}px` }}>
                            {pixels(BODY, 'E', BODY_X, BODY_Y).map((p, i) => (
                                <rect key={`e${i}`} x={p.x} y={p.y} width={P} height={P} fill="#2997ff" />
                            ))}
                        </g>
                        {/* the block it carries */}
                        <rect className="apex-sprite-cargo" x={48} y={52} width={8} height={8} fill="#30d158" />
                    </g>
                    {/* shadow */}
                    <rect className="apex-sprite-shadow" x={36} y={84} width={32} height={4} fill="currentColor" opacity={0.12} />
                </svg>

                {/* the row the blocks are delivered into */}
                <div className="mt-5 flex gap-[3px]" aria-hidden="true">
                    {Array.from({ length: 8 }, (_, i) => (
                        <span key={i} className="apex-block w-[10px] h-[10px] bg-ink" style={{ animationDelay: `${i * 0.22}s` }} />
                    ))}
                </div>
                <p className="mt-5 text-[13px] font-medium text-ink-soft">Assembling the core…</p>
            </div>
        </div>
    );
}
