"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { filterTube, tubeCategories, tubeClips } from "@/lib/tube";

export function TubeBrowse() {
  const [cat, setCat] = useState<(typeof tubeCategories)[number]>("Trending");
  const [q, setQ] = useState("");

  const clips = useMemo(() => filterTube(tubeClips, cat, q), [cat, q]);

  return (
    <div className="space-y-5">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-wrap gap-2"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search videos, creators, tags…"
          className="min-w-[200px] flex-1 rounded-lg border border-snow/15 bg-void-elevated px-4 py-2.5 text-sm outline-none focus:border-coral"
        />
        <button
          type="submit"
          className="btn-modern rounded-lg bg-coral px-5 py-2.5 text-sm font-semibold text-void"
        >
          Search
        </button>
      </form>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {tubeCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`btn-modern shrink-0 rounded px-3 py-1.5 text-xs font-semibold ${
              cat === c
                ? "bg-coral text-void"
                : "bg-void-elevated text-snow/80 hover:bg-snow/10"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="text-xs text-haze">
        {clips.length} videos · tube-style browse · tip / sub / PPV on creator
        pages
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {clips.map((clip) => (
          <Link
            key={clip.id}
            href={`/creators/${clip.creatorId}`}
            className="group"
          >
            <div className="relative aspect-video overflow-hidden rounded-lg border border-snow/10 bg-void-elevated">
              <div
                className={`absolute inset-[-4%] bg-cover bg-center transition duration-500 group-hover:scale-105 ${
                  clip.moving ? "fans-sway" : ""
                }`}
                style={{ backgroundImage: `url('${clip.thumb}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                <span className="rounded-full bg-coral/95 px-4 py-2 text-xs font-bold uppercase text-void shadow-lg">
                  Play
                </span>
              </div>
              <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 text-[0.65rem] font-semibold text-snow">
                {clip.duration}
              </span>
              <span className="absolute left-2 top-2 rounded bg-void/80 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase text-champagne">
                {clip.access === "ppv"
                  ? `PPV · ${clip.ppvSparks}`
                  : clip.access === "free"
                    ? "Free"
                    : "Subs"}
              </span>
            </div>
            <div className="mt-2 px-0.5">
              <p className="line-clamp-2 text-sm font-medium text-snow/95 group-hover:text-coral">
                {clip.title}
              </p>
              <p className="mt-1 text-xs text-haze">
                {clip.creatorName} · @{clip.handle}
              </p>
              <p className="mt-0.5 text-[0.65rem] text-haze">
                {clip.views.toLocaleString()} views
              </p>
            </div>
          </Link>
        ))}
      </div>

      {clips.length === 0 && (
        <p className="rounded-2xl border border-snow/10 p-8 text-center text-haze">
          No videos match that search.
        </p>
      )}
    </div>
  );
}
