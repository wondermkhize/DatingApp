"use client";

import { FormEvent, useState } from "react";
import { ProfileCard } from "@/lib/profiles";

type Target =
  | { type: "prompt"; id: string; label: string; answer: string }
  | { type: "photo"; id: string; label: string; answer: string };

export function DiscoverFeed({ profiles }: { profiles: ProfileCard[] }) {
  const [queue, setQueue] = useState(profiles);
  const [sent, setSent] = useState(0);
  const [composer, setComposer] = useState<{
    profile: ProfileCard;
    target: Target;
  } | null>(null);
  const [comment, setComment] = useState("");
  const [starters, setStarters] = useState<string[]>([]);
  const [loadingTips, setLoadingTips] = useState(false);
  const [toast, setToast] = useState("");

  const current = queue[0];

  async function openLike(profile: ProfileCard, target: Target) {
    setComposer({ profile, target });
    setComment("");
    setStarters([]);
    setLoadingTips(true);
    const res = await fetch("/api/ai/convo-starters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: profile.name,
        targetType: target.type,
        target: target.label,
        question: target.label,
        answer: target.answer,
      }),
    });
    setLoadingTips(false);
    if (res.ok) {
      const data = (await res.json()) as { starters: string[] };
      setStarters(data.starters);
    }
  }

  function skip() {
    setQueue((q) => q.slice(1));
    setComposer(null);
  }

  function submitLike(event: FormEvent) {
    event.preventDefault();
    if (!composer || comment.trim().length < 2) return;
    setSent((n) => n + 1);
    setToast(`Like + note sent to ${composer.profile.name}`);
    setComposer(null);
    setQueue((q) => q.slice(1));
    window.setTimeout(() => setToast(""), 2400);
  }

  if (!current) {
    return (
      <div className="animate-rise-scale mx-auto max-w-xl rounded-3xl border border-snow/10 bg-void-elevated p-10 text-center">
        <p className="font-[family-name:var(--font-syne)] text-2xl font-semibold">
          You’re caught up
        </p>
        <p className="mt-3 text-haze">
          {sent > 0
            ? `${sent} thoughtful like${sent === 1 ? "" : "s"} sent. Check Likes You and Matches.`
            : "New verified profiles drop throughout the day."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-5 pb-24 md:pb-8">
      {toast && (
        <div className="animate-rise fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-full bg-champagne px-5 py-2.5 text-sm font-semibold text-void shadow-lg md:bottom-8">
          {toast}
        </div>
      )}

      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-haze">
        <span>For you · {queue.length} left</span>
        <span className="text-champagne">Prompt likes win</span>
      </div>

      <article
        key={current.id}
        className="animate-card-in overflow-hidden rounded-[1.75rem] border border-snow/10 bg-void-elevated shadow-[0_28px_70px_rgba(0,0,0,0.35)]"
      >
        <div className="relative aspect-[4/5]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${current.photos[0]}')` }}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/80 to-transparent p-5 pt-28">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-semibold">
                {current.name}, {current.age}
              </h2>
              {current.verified && (
                <span className="rounded-full bg-champagne/20 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-champagne">
                  Verified
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-snow/75">
              {current.job} · {current.city}
            </p>
            <p className="mt-2 inline-flex rounded-full border border-snow/20 px-3 py-1 text-xs text-snow/85">
              {current.intent}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openLike(current, {
                type: "photo",
                id: "photo-0",
                label: "Main photo",
                answer: current.bio,
              })
            }
            className="btn-modern absolute bottom-5 right-5 rounded-full bg-coral px-4 py-2 text-xs font-semibold text-void shadow-lg"
          >
            Like photo
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-snow/85">{current.bio}</p>
          <div className="flex flex-wrap gap-2">
            {current.interests.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-snow/15 px-3 py-1 text-xs text-haze"
              >
                {tag}
              </span>
            ))}
          </div>

          {current.prompts.map((prompt) => (
            <div
              key={prompt.id}
              className="rounded-2xl border border-snow/10 bg-void/60 p-4"
            >
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-champagne">
                {prompt.question}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-snow">
                {prompt.answer}
              </p>
              <button
                type="button"
                onClick={() =>
                  openLike(current, {
                    type: "prompt",
                    id: prompt.id,
                    label: prompt.question,
                    answer: prompt.answer,
                  })
                }
                className="btn-modern mt-3 rounded-full border border-coral/50 px-4 py-1.5 text-xs font-semibold text-coral hover:bg-coral hover:text-void"
              >
                Like + comment
              </button>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-2">
            {current.photos.slice(1).map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() =>
                  openLike(current, {
                    type: "photo",
                    id: `photo-${i + 1}`,
                    label: `Photo ${i + 2}`,
                    answer: current.bio,
                  })
                }
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${src}')` }}
                />
                <span className="absolute bottom-2 right-2 rounded-full bg-void/70 px-2 py-1 text-[0.65rem] text-snow backdrop-blur">
                  Like
                </span>
              </button>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={skip}
              className="btn-modern flex-1 rounded-full border border-snow/20 py-3 text-sm font-medium hover:bg-snow/10"
            >
              Skip
            </button>
          </div>
          <p className="text-center text-xs text-haze">{current.lastActive}</p>
        </div>
      </article>

      {composer && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-void/70 p-4 backdrop-blur-sm sm:items-center">
          <form
            onSubmit={submitLike}
            className="animate-rise-scale w-full max-w-md rounded-3xl border border-snow/15 bg-void-elevated p-5 shadow-2xl"
          >
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
              Like {composer.profile.name}
            </p>
            <p className="mt-2 text-sm text-haze">
              On: <span className="text-snow">{composer.target.label}</span>
            </p>
            <p className="mt-1 line-clamp-2 text-sm text-snow/70">
              “{composer.target.answer}”
            </p>

            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.14em] text-haze">
                Halo AI convo starters
              </p>
              {loadingTips ? (
                <p className="mt-2 text-sm text-haze">Crafting tips…</p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {starters.map((tip) => (
                    <li key={tip}>
                      <button
                        type="button"
                        onClick={() =>
                          setComment((c) => (c ? c : tip.replace(/^Ask |^Share |^Offer |^Comment |^Keep /, "")))
                        }
                        className="w-full rounded-2xl border border-snow/10 bg-void/50 px-3 py-2 text-left text-xs leading-relaxed text-snow/85 transition hover:border-champagne/40"
                      >
                        {tip}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <label className="mt-4 block text-sm">
              <span className="text-haze">Your note (required)</span>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                required
                minLength={2}
                placeholder="Write in your voice…"
                className="mt-1.5 w-full rounded-2xl border border-snow/15 bg-void px-4 py-3 text-sm outline-none transition focus:border-coral"
              />
            </label>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setComposer(null)}
                className="btn-modern flex-1 rounded-full border border-snow/20 py-3 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-modern flex-1 rounded-full bg-coral py-3 text-sm font-semibold text-void"
              >
                Send like
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
