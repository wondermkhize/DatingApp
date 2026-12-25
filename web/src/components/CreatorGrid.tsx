"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { creatorCategories, creators, CreatorTag } from "@/lib/creators";

function MovingCover({
  frames,
  active,
  delay = 0,
}: {
  frames: string[];
  active: boolean;
  delay?: number;
}) {
  const shots = frames.slice(0, 3);
  return (
    <div
      className={`absolute inset-[-8%] ${active ? "fans-sway" : ""}`}
      style={{ animationDelay: active ? `${delay}s` : undefined }}
    >
      {shots.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className={`absolute inset-0 bg-cover bg-center ${
            active
              ? `fans-frame${i > 0 ? ` fans-frame-${i + 1}` : ""}`
              : ""
          }`}
          style={{
            backgroundImage: `url('${src}')`,
            opacity: active ? undefined : i === 0 ? 1 : 0,
          }}
        />
      ))}
    </div>
  );
}

export function CreatorGrid() {
  const [cat, setCat] = useState<(typeof creatorCategories)[number]>("All");
  const [viewers, setViewers] = useState<Record<string, number>>({});
  const [talking, setTalking] = useState<Record<string, boolean>>({});

  const list = useMemo(() => {
    if (cat === "All") return creators;
    return creators.filter((c) => c.tags.includes(cat as CreatorTag));
  }, [cat]);

  useEffect(() => {
    const seed: Record<string, number> = {};
    const talk: Record<string, boolean> = {};
    creators.forEach((c) => {
      seed[c.id] = c.showViewers;
      talk[c.id] = c.performing;
    });
    setViewers(seed);
    setTalking(talk);

    const id = window.setInterval(() => {
      setViewers((prev) => {
        const next = { ...prev };
        creators.forEach((c) => {
          if (!c.performing) return;
          const delta =
            Math.random() > 0.5 ? 1 : Math.random() > 0.8 ? -1 : 0;
          next[c.id] = Math.max(20, (next[c.id] ?? c.showViewers) + delta);
        });
        return next;
      });
      setTalking((prev) => {
        const next = { ...prev };
        creators.forEach((c) => {
          if (!c.performing) return;
          if (Math.random() > 0.55) next[c.id] = !prev[c.id];
        });
        return next;
      });
    }, 1600);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {creatorCategories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`btn-modern shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              cat === c
                ? "bg-coral text-void"
                : "border border-snow/20 text-snow/80"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((creator, i) => {
          const live = creator.performing;
          const count = viewers[creator.id] ?? creator.showViewers;
          const isTalking = talking[creator.id];
          return (
            <Link
              key={creator.id}
              href={`/creators/${creator.id}`}
              className={`group relative aspect-[3/4] overflow-hidden rounded-xl border border-snow/10 bg-void-elevated ${
                live ? "fans-stage" : ""
              }`}
            >
              <MovingCover
                frames={creator.frames}
                active={live || creator.online}
                delay={-(i % 5) * 1.4}
              />
              <div className="live-scan absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="absolute left-2 top-2 flex flex-wrap items-center gap-1">
                {live ? (
                  <span className="inline-flex items-center gap-1 rounded bg-coral px-1.5 py-0.5 text-[0.6rem] font-bold uppercase text-void">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-void" />
                    Live show
                  </span>
                ) : creator.online ? (
                  <span className="rounded bg-emerald-400 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase text-void">
                    Online
                  </span>
                ) : (
                  <span className="rounded bg-void/70 px-1.5 py-0.5 text-[0.6rem] font-bold text-snow backdrop-blur">
                    Fans
                  </span>
                )}
                {creator.verified && (
                  <span className="rounded bg-champagne/90 px-1.5 py-0.5 text-[0.6rem] font-bold text-void">
                    ✓
                  </span>
                )}
                {isTalking && live && (
                  <span className="inline-flex items-center rounded bg-black/65 px-1.5 py-0.5 backdrop-blur">
                    <span className="talk-meter" aria-hidden>
                      <span />
                      <span />
                      <span />
                      <span />
                    </span>
                  </span>
                )}
              </div>

              {live && (
                <div className="absolute right-2 top-2 rounded bg-void/75 px-1.5 py-0.5 text-[0.65rem] backdrop-blur viewer-pop">
                  {count.toLocaleString()}
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-[family-name:var(--font-syne)] text-sm font-semibold text-snow">
                  {creator.name}
                </p>
                <p className="text-[0.65rem] text-snow/70">@{creator.handle}</p>
                <p className="mt-1 text-[0.65rem] text-champagne">
                  R{creator.priceMonthlyZar}/mo ·{" "}
                  {creator.subscribers.toLocaleString()} fans
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
