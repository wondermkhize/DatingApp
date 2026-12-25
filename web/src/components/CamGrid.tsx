"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  liveCategories,
  liveFilters,
  liveGenders,
  liveRooms,
  LiveGender,
  LiveTag,
} from "@/lib/live";

function TalkMeter() {
  return (
    <span className="talk-meter" aria-hidden>
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export function CamGrid() {
  const [gender, setGender] = useState<(typeof liveGenders)[number]["id"]>("all");
  const [cat, setCat] = useState<(typeof liveCategories)[number]>("All");
  const [age, setAge] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState<string | null>(null);
  const [ticks, setTicks] = useState<Record<string, number>>({});
  const [talking, setTalking] = useState<Record<string, boolean>>({});

  const rooms = useMemo(() => {
    return liveRooms.filter((r) => {
      if (gender !== "all" && r.gender !== (gender as LiveGender)) return false;
      if (cat !== "All" && !r.tags.includes(cat as LiveTag)) return false;
      if (showFilter === "Public" && r.mode !== "public") return false;
      if (showFilter === "Private" && r.mode !== "private") return false;
      if (showFilter === "Group" && r.mode !== "group") return false;
      if (showFilter === "HD" && !r.tags.includes("HD")) return false;
      if (showFilter === "VR" && !r.tags.includes("VR")) return false;
      if (showFilter === "New" && !r.tags.includes("New")) return false;
      if (age === "18-22" && (r.age < 18 || r.age > 22)) return false;
      if (age === "22-30" && (r.age < 22 || r.age > 30)) return false;
      if (age === "30-40" && (r.age < 30 || r.age > 40)) return false;
      if (age === "40+" && r.age < 40) return false;
      return true;
    });
  }, [gender, cat, age, showFilter]);

  useEffect(() => {
    const seed: Record<string, number> = {};
    const talk: Record<string, boolean> = {};
    liveRooms.forEach((r) => {
      seed[r.id] = r.viewers;
      talk[r.id] = r.live && Math.random() > 0.35;
    });
    setTicks(seed);
    setTalking(talk);

    const id = window.setInterval(() => {
      setTicks((prev) => {
        const next = { ...prev };
        liveRooms.forEach((r) => {
          if (!r.live) return;
          const delta =
            Math.random() > 0.55 ? 1 : Math.random() > 0.85 ? -1 : 0;
          next[r.id] = Math.max(12, (next[r.id] ?? r.viewers) + delta);
        });
        return next;
      });
      setTalking((prev) => {
        const next = { ...prev };
        liveRooms.forEach((r) => {
          if (!r.live) return;
          if (Math.random() > 0.6) next[r.id] = !prev[r.id];
        });
        return next;
      });
    }, 1800);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex gap-1 overflow-x-auto border-b border-snow/10 pb-0">
        {liveGenders.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGender(g.id)}
            className={`shrink-0 border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
              gender === g.id
                ? "border-coral text-coral"
                : "border-transparent text-haze hover:text-snow"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {liveCategories.map((c) => (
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

      <div className="grid gap-4 lg:grid-cols-[200px_1fr]">
        <aside className="hidden space-y-4 rounded-xl border border-snow/10 bg-void-elevated p-3 lg:block">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-haze">
              Age
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {liveFilters.age.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAge(age === a ? null : a)}
                  className={`rounded px-2 py-1.5 text-left text-xs ${
                    age === a
                      ? "bg-coral/20 text-coral"
                      : "text-snow/75 hover:bg-snow/5"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-haze">
              Show type
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {liveFilters.show.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShowFilter(showFilter === s ? null : s)}
                  className={`rounded px-2 py-1.5 text-left text-xs ${
                    showFilter === s
                      ? "bg-coral/20 text-coral"
                      : "text-snow/75 hover:bg-snow/5"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[0.65rem] text-haze">
            {rooms.length} rooms · Stripchat-style browse
          </p>
        </aside>

        <div>
          <div className="mb-3 flex gap-2 overflow-x-auto lg:hidden">
            {liveFilters.show.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShowFilter(showFilter === s ? null : s)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[0.65rem] ${
                  showFilter === s
                    ? "border-coral text-coral"
                    : "border-snow/15 text-haze"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
            {rooms.map((room, i) => {
              const pct = Math.min(
                100,
                Math.round((room.goalCurrent / room.goalTarget) * 100),
              );
              const viewers = ticks[room.id] ?? room.viewers;
              const isTalking = talking[room.id];
              return (
                <Link
                  key={room.id}
                  href={`/live/${room.id}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-md border border-snow/10 bg-void-elevated"
                  style={{ animationDelay: `${(i % 8) * 0.04}s` }}
                >
                  <div
                    className={`absolute inset-[-6%] ${room.live ? "fans-sway" : ""}`}
                    style={{ animationDelay: `${(i % 5) * -2.4}s` }}
                  >
                    {(room.frames?.length ? room.frames : [room.thumbnail])
                      .slice(0, 3)
                      .map((src, fi) => (
                        <div
                          key={`${room.id}-f-${fi}`}
                          className={`absolute inset-0 bg-cover bg-center ${
                            room.live
                              ? `fans-frame${fi > 0 ? ` fans-frame-${fi + 1}` : ""}`
                              : ""
                          }`}
                          style={{
                            backgroundImage: `url('${src}')`,
                            opacity: room.live ? undefined : fi === 0 ? 1 : 0,
                          }}
                        />
                      ))}
                  </div>
                  <div className="live-scan absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                  <div className="absolute left-1.5 top-1.5 flex flex-wrap items-center gap-0.5">
                    <span className="inline-flex items-center gap-1 rounded-sm bg-coral px-1 py-0.5 text-[0.55rem] font-bold uppercase text-void">
                      <span className="live-dot h-1 w-1 rounded-full bg-void" />
                      {room.mode === "private"
                        ? "Private"
                        : room.mode === "group"
                          ? "Group"
                          : "Live"}
                    </span>
                    {room.tags.includes("HD") && (
                      <span className="rounded-sm bg-void/75 px-1 py-0.5 text-[0.55rem] font-bold text-snow">
                        HD
                      </span>
                    )}
                    {room.tags.includes("VR") && (
                      <span className="rounded-sm bg-champagne/90 px-1 py-0.5 text-[0.55rem] font-bold text-void">
                        VR
                      </span>
                    )}
                    {isTalking && room.mode !== "private" && (
                      <span className="inline-flex items-center rounded-sm bg-black/65 px-1 py-0.5">
                        <TalkMeter />
                      </span>
                    )}
                  </div>

                  <div className="absolute right-1.5 top-1.5 rounded-sm bg-void/80 px-1 py-0.5 text-[0.6rem] backdrop-blur">
                    {viewers.toLocaleString()}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-1.5">
                    <p className="truncate text-xs font-semibold text-white">
                      {room.hostName}
                      {room.verified ? " ✓" : ""}
                      <span className="ml-1 text-[0.55rem] font-normal text-white/65">
                        {room.age} · {room.country}
                      </span>
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[0.6rem] text-white/70">
                      {room.title}
                    </p>
                    <div className="mt-1 h-0.5 overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-champagne transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {rooms.length === 0 && (
            <p className="rounded-2xl border border-snow/10 p-8 text-center text-haze">
              No rooms match these filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
