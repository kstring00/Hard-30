"use client";

import { useMemo, useRef, useState } from "react";
import { WeightEntry } from "@/lib/types";
import { fromIso, shortDate } from "@/lib/dates";

/**
 * Weight-over-time line chart, hand-rolled SVG (no chart lib needed for
 * one series). Single series → no legend; the card title names it.
 * 2px line, recessive grid, direct label on the latest point, and a
 * touch/hover crosshair with a tooltip.
 *
 * Line color comes from the CSS var --chart-line so light/dark themes
 * each use their validated shade.
 */

const W = 360;
const H = 180;
const PAD = { top: 14, right: 40, bottom: 22, left: 34 };

export default function WeightChart({ entries }: { entries: WeightEntry[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const { points, ticks, xLabels } = useMemo(() => {
    if (entries.length === 0)
      return { points: [], ticks: [], xLabels: [] as { x: number; label: string }[] };

    const times = entries.map((e) => fromIso(e.date).getTime());
    const weights = entries.map((e) => e.weight);
    const tMin = Math.min(...times);
    const tMax = Math.max(...times);
    const wMin = Math.min(...weights);
    const wMax = Math.max(...weights);
    // Pad the y-domain so the line doesn't hug the edges; keep ≥4lb span.
    const span = Math.max(wMax - wMin, 4);
    const yLo = wMin - span * 0.15;
    const yHi = wMax + span * 0.15;

    const x = (t: number) =>
      tMax === tMin
        ? (W - PAD.left - PAD.right) / 2 + PAD.left
        : PAD.left + ((t - tMin) / (tMax - tMin)) * (W - PAD.left - PAD.right);
    const y = (w: number) =>
      PAD.top + (1 - (w - yLo) / (yHi - yLo)) * (H - PAD.top - PAD.bottom);

    const points = entries.map((e, i) => ({
      x: x(times[i]),
      y: y(e.weight),
      entry: e,
    }));

    // 3 horizontal grid ticks at nice-ish values.
    const ticks = [0.25, 0.5, 0.75].map((f) => {
      const w = yLo + (yHi - yLo) * f;
      return { y: y(w), label: String(Math.round(w)) };
    });

    // First and last date on the x axis.
    const xLabels =
      entries.length > 1
        ? [
            { x: points[0].x, label: shortDate(entries[0].date) },
            {
              x: points[points.length - 1].x,
              label: shortDate(entries[entries.length - 1].date),
            },
          ]
        : [{ x: points[0].x, label: shortDate(entries[0].date) }];

    return { points, ticks, xLabels };
  }, [entries]);

  if (entries.length === 0) {
    return (
      <p className="text-muted text-sm py-6 text-center">
        Log your first weigh-in to start the chart.
      </p>
    );
  }

  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const last = points[points.length - 1];
  const hovered = hover !== null ? points[hover] : null;

  /** Map a pointer position to the nearest data point. */
  const handleMove = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * W;
    let best = 0;
    let bestDist = Infinity;
    points.forEach((p, i) => {
      const d = Math.abs(p.x - px);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setHover(best);
  };

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full touch-pan-y select-none"
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseLeave={() => setHover(null)}
        onTouchStart={(e) => handleMove(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={() => setHover(null)}
        role="img"
        aria-label={`Weight chart, ${entries.length} entries, latest ${last.entry.weight} lbs`}
      >
        {/* Recessive grid */}
        {ticks.map((t) => (
          <g key={t.y}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={t.y}
              y2={t.y}
              stroke="var(--line)"
              strokeWidth="1"
            />
            <text
              x={PAD.left - 6}
              y={t.y + 3}
              textAnchor="end"
              fontSize="9"
              fill="var(--muted)"
            >
              {t.label}
            </text>
          </g>
        ))}

        {/* X labels: first + last date */}
        {xLabels.map((l, i) => (
          <text
            key={i}
            x={l.x}
            y={H - 6}
            textAnchor={i === 0 ? "start" : "end"}
            fontSize="9"
            fill="var(--muted)"
          >
            {l.label}
          </text>
        ))}

        {/* Crosshair */}
        {hovered && (
          <line
            x1={hovered.x}
            x2={hovered.x}
            y1={PAD.top}
            y2={H - PAD.bottom}
            stroke="var(--muted)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}

        {/* The line */}
        <path d={path} fill="none" stroke="var(--chart-line)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

        {/* Latest point, direct-labeled */}
        <circle cx={last.x} cy={last.y} r="4" fill="var(--chart-line)" stroke="var(--card)" strokeWidth="2" />
        <text
          x={Math.min(last.x + 6, W - 2)}
          y={last.y - 7}
          textAnchor="end"
          fontSize="11"
          fontWeight="700"
          fill="var(--ink)"
        >
          {last.entry.weight} lb
        </text>

        {/* Hovered point */}
        {hovered && hovered !== last && (
          <circle cx={hovered.x} cy={hovered.y} r="4" fill="var(--chart-line)" stroke="var(--card)" strokeWidth="2" />
        )}
      </svg>

      {/* Tooltip */}
      {hovered && (
        <div
          className="absolute top-0 -translate-x-1/2 bg-ink text-paper text-xs font-semibold rounded-lg px-2 py-1 pointer-events-none whitespace-nowrap"
          style={{ left: `${(hovered.x / W) * 100}%` }}
        >
          {shortDate(hovered.entry.date)}: {hovered.entry.weight} lb
        </div>
      )}
    </div>
  );
}
