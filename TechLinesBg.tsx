'use client';

/* ───────────────────────────────────────────────────────────────────────
   Animated "tech lines" page backdrop.
   Circuit traces enter from every edge and flow inward, MERGING into a
   central junction — a continuous stream of light running along the paths.
   Rendered as a fixed layer that begins AFTER the header + sidebar, so it
   only ever sits behind the page content (never over the chrome).
   Brand colour: #c9907c
   ─────────────────────────────────────────────────────────────────────── */

const C = '#c9907c';
const CX = 600;
const CY = 400;
const HUB_L = CX - 70;   // left-side merge column
const HUB_R = CX + 70;   // right-side merge column

type Trace = { d: string; sx: number; sy: number };

function buildTraces(): Trace[] {
    const traces: Trace[] = [];
    const ys = [70, 170, 270, 360, 440, 530, 630, 730];

    // From the left edge → elbow → merge column → centre
    for (const y of ys) {
        const ex = HUB_L - Math.abs(CY - y);
        traces.push({ d: `M0 ${y} H ${ex} L ${HUB_L} ${CY} H ${CX}`, sx: 0, sy: y });
    }
    // From the right edge → elbow → merge column → centre
    for (const y of ys) {
        const ex = HUB_R + Math.abs(CY - y);
        traces.push({ d: `M1200 ${y} H ${ex} L ${HUB_R} ${CY} H ${CX}`, sx: 1200, sy: y });
    }
    // Diagonal feeders from top & bottom, also merging at the centre
    for (const x of [220, 360, 840, 980]) {
        const ey = CY - Math.abs(CX - x);
        traces.push({ d: `M${x} 0 V ${ey} L ${CX} ${CY}`, sx: x, sy: 0 });
    }
    for (const x of [220, 360, 840, 980]) {
        const ey = CY + Math.abs(CX - x);
        traces.push({ d: `M${x} 800 V ${ey} L ${CX} ${CY}`, sx: x, sy: 800 });
    }
    return traces;
}

const TRACES = buildTraces();

export default function TechLinesBg() {
    return (
        <div
            aria-hidden
            className="pointer-events-none fixed -z-[1] select-none"
            style={{ top: '9rem', left: '16rem', right: 0, bottom: 0 }}
        >
            <svg
                className="h-full w-full"
                viewBox="0 0 1200 800"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
            >
                {/* Layer 1 — faint static traces */}
                <g stroke={C} strokeWidth={1.4} opacity={0.16} strokeLinecap="round" strokeLinejoin="round">
                    {TRACES.map((t, i) => <path key={`b${i}`} d={t.d} />)}
                </g>

                {/* Layer 2 — light flowing inward along every trace (the "merge") */}
                <g stroke={C} strokeWidth={2.2} opacity={0.6} strokeLinecap="round" strokeLinejoin="round">
                    {TRACES.map((t, i) => (
                        <path
                            key={`f${i}`}
                            d={t.d}
                            className="tl-flow"
                            style={{ animationDelay: `${-(i % 8) * 0.22}s` }}
                        />
                    ))}
                </g>

                {/* Edge node dots */}
                <g fill={C} opacity={0.5}>
                    {TRACES.map((t, i) => <circle key={`n${i}`} cx={t.sx} cy={t.sy} r={3.4} />)}
                </g>

                {/* Central junction where the lines merge — soft glow + pulsing core */}
                <circle cx={CX} cy={CY} r={26} fill={C} opacity={0.1} className="tl-merge-glow" />
                <circle cx={CX} cy={CY} r={6} fill={C} className="tl-merge-core" />
            </svg>
        </div>
    );
}
