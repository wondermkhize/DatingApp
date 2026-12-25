"use client";

import { AttractionInsight } from "@/lib/attraction-ai";

export function AttractionPanel({
  insight,
  compact = false,
}: {
  insight: AttractionInsight;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-champagne/25 bg-void/70 p-4 backdrop-blur-md ${
        compact ? "" : "md:p-5"
      }`}
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.2em] text-champagne">
            Attraction AI
          </p>
          <p className="mt-1 font-[family-name:var(--font-syne)] text-lg font-semibold text-snow">
            {insight.label}
          </p>
        </div>
        <p className="font-[family-name:var(--font-syne)] text-3xl font-bold text-coral">
          {insight.score}
          <span className="text-base text-snow/60">%</span>
        </p>
      </div>

      {!compact && (
        <>
          <ul className="mt-4 space-y-2 text-sm text-snow/80">
            {insight.reasons.map((reason) => (
              <li key={reason} className="flex gap-2">
                <span className="text-champagne">▸</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-snow/10 pt-4">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-haze">
              AI icebreakers
            </p>
            <p className="mt-2 text-sm leading-relaxed text-snow/85">
              {insight.icebreakers[0]}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
