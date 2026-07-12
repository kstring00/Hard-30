"use client";

import { NET_CARB_LIMIT } from "@/lib/types";

/**
 * The big net-carb counter. Green when comfortably under 25g,
 * amber as you approach, red at/over the limit.
 */
export default function NetCarbMeter({ netCarbs }: { netCarbs: number }) {
  const pct = Math.min((netCarbs / NET_CARB_LIMIT) * 100, 100);
  const zone =
    netCarbs >= NET_CARB_LIMIT ? "over" : netCarbs >= NET_CARB_LIMIT * 0.75 ? "close" : "ok";

  const color =
    zone === "over" ? "text-bad" : zone === "close" ? "text-accent" : "text-good";
  const bar =
    zone === "over" ? "bg-bad" : zone === "close" ? "bg-accent" : "bg-good";

  return (
    <div>
      <div className="flex items-end justify-between mb-1">
        <span className="text-xs font-bold uppercase tracking-wide text-muted">
          Net carbs
        </span>
        <span className={`font-black text-3xl tabular-nums ${color}`}>
          {Math.round(netCarbs * 10) / 10}
          <span className="text-sm font-bold text-muted"> / {NET_CARB_LIMIT}g</span>
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-line overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {zone === "over" && (
        <p className="text-xs text-bad font-semibold mt-1">Over the keto limit for today</p>
      )}
    </div>
  );
}
