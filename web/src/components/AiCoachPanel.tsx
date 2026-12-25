"use client";

import { useState } from "react";
import { ProfileCard } from "@/lib/profiles";

type CoachResult = {
  score: number;
  headline: string;
  why: string;
  openers: string[];
  nextMoves: string[];
  safetyNote: string;
};

export function AiCoachPanel({ profile }: { profile: ProfileCard }) {
  const [loading, setLoading] = useState(false);
  const [coach, setCoach] = useState<CoachResult | null>(null);
  const [error, setError] = useState("");

  async function runCoach() {
    setLoading(true);
    setError("");
    const res = await fetch("/api/ai/match-coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: profile.name,
        bio: profile.bio,
        interests: profile.interests,
        vibe: "intentional",
      }),
    });
    setLoading(false);

    if (!res.ok) {
      setError("AI coach is unavailable right now.");
      return;
    }

    const data = (await res.json()) as { coach: CoachResult };
    setCoach(data.coach);
  }

  return (
    <aside className="rounded-[1.75rem] border border-champagne/25 bg-[linear-gradient(160deg,rgba(242,193,78,0.12),rgba(21,21,28,0.95))] p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.22em] text-champagne">
            Halo AI
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold">
            Match coach
          </h3>
          <p className="mt-2 text-sm text-haze">
            Instant openers, compatibility read, and what to do next with{" "}
            {profile.name}.
          </p>
        </div>
        <button
          type="button"
          onClick={runCoach}
          disabled={loading}
          className="btn-modern shrink-0 rounded-full bg-champagne px-4 py-2 text-xs font-semibold text-void hover:brightness-110 disabled:opacity-60"
        >
          {loading ? "Thinking…" : coach ? "Refresh" : "Ask AI"}
        </button>
      </div>

      {error && <p className="mt-4 text-sm text-coral">{error}</p>}

      {coach && (
        <div className="animate-rise-scale mt-5 space-y-4">
          <div className="flex items-end gap-3">
            <p className="font-[family-name:var(--font-syne)] text-4xl font-bold text-champagne">
              {coach.score}
            </p>
            <p className="pb-1 text-sm text-snow/80">{coach.headline}</p>
          </div>
          <p className="text-sm leading-relaxed text-snow/80">{coach.why}</p>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-haze">
              Openers
            </p>
            <ul className="mt-2 space-y-2">
              {coach.openers.map((line) => (
                <li
                  key={line}
                  className="rounded-2xl border border-snow/10 bg-void/50 px-3 py-2 text-sm text-snow/90 transition hover:border-champagne/40"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-haze">{coach.safetyNote}</p>
        </div>
      )}
    </aside>
  );
}
