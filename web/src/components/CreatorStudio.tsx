"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Creator, CreatorPost } from "@/lib/creators";
import { speakHost, stopHostVoice } from "@/lib/voice";

function canView(
  post: CreatorPost,
  subscribed: boolean,
  unlocked: Set<string>,
) {
  if (post.access === "free") return true;
  if (post.access === "subscribers") return subscribed;
  if (post.access === "ppv") return unlocked.has(post.id) || subscribed;
  return false;
}

type FloatTip = { id: number; label: string; x: number };

export function CreatorStudio({ creator }: { creator: Creator }) {
  const [subscribed, setSubscribed] = useState(false);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [sparks, setSparks] = useState(200);
  const [status, setStatus] = useState("");
  const [tipFlash, setTipFlash] = useState("");
  const [viewers, setViewers] = useState(creator.showViewers);
  const [talking, setTalking] = useState(creator.performing);
  const [privateMode, setPrivateMode] = useState(false);
  const [floats, setFloats] = useState<FloatTip[]>([]);
  const [bubble, setBubble] = useState(
    creator.performing
      ? `${creator.name}: Tip Say hi / Talk / Dance — I’ll engage live 💬`
      : "",
  );

  const openCount = useMemo(
    () =>
      creator.posts.filter((p) => canView(p, subscribed, unlocked)).length,
    [creator.posts, subscribed, unlocked],
  );

  const talkLines = useMemo(
    () => [
      "Thanks for being here — tip Talk to me",
      "Who wants a dance? Tip menu is open",
      "I’m reading every tip — keep chatting",
      "Show more unlocks with Sparks — engage me",
      "Private is available when you’re ready",
    ],
    [],
  );

  useEffect(() => {
    return () => stopHostVoice();
  }, []);

  useEffect(() => {
    if (!creator.performing) return;
    const id = window.setInterval(() => {
      setViewers((v) =>
        Math.max(20, v + (Math.random() > 0.45 ? 1 : Math.random() > 0.7 ? -1 : 0)),
      );
      setTalking(true);
      const line = talkLines[Math.floor(Math.random() * talkLines.length)];
      setBubble(`${creator.name}: ${line}`);
      speakHost(line);
    }, 4200);
    return () => window.clearInterval(id);
  }, [creator.performing, creator.name, talkLines]);

  function spawnFloat(label: string) {
    const id = Date.now() + Math.random();
    const x = 15 + Math.random() * 60;
    setFloats((f) => [...f, { id, label, x }].slice(-8));
    window.setTimeout(() => {
      setFloats((f) => f.filter((item) => item.id !== id));
    }, 2300);
  }

  function subscribe() {
    setSubscribed(true);
    setStatus(
      `Subscribed to @${creator.handle} · R${creator.priceMonthlyZar}/mo`,
    );
  }

  function unlock(post: CreatorPost) {
    const cost = post.ppvSparks ?? 50;
    if (sparks < cost) {
      setStatus("Not enough Sparks — buy a pack.");
      return;
    }
    setSparks((s) => s - cost);
    setUnlocked((prev) => new Set(prev).add(post.id));
    setStatus(`Unlocked · ${cost} Sparks`);
  }

  function tip(amount: number, label: string) {
    if (sparks < amount) {
      setStatus("Not enough Sparks — buy a pack.");
      return;
    }
    setSparks((s) => s - amount);
    setTipFlash(`${label} · ${amount} Sparks`);
    setStatus(`${creator.name} engaged: ${label}`);
    setTalking(true);
    const reply =
      label === "Body move"
        ? "Moving my body for you"
        : label === "Voice talk"
          ? "Voice talking to you now"
          : label === "Nude unlock"
            ? "Nude show unlocked — body on"
            : label === "Private nude"
              ? "Private nude starting"
              : `Thanks for ${label}`;
    setBubble(`${creator.name}: ${reply}`);
    speakHost(reply);
    if (label === "Nude unlock" || label === "Private nude") {
      setPrivateMode(label === "Private nude" ? true : privateMode);
    }
    spawnFloat(label);
    setViewers((v) => v + Math.ceil(amount / 25));
    window.setTimeout(() => setTipFlash(""), 1800);
  }

  function startPrivate() {
    tip(creator.privateShowSparks, "Private show");
    setPrivateMode(true);
    setStatus(`Private show with ${creator.name} — tip menu stays live.`);
  }

  return (
    <div className="space-y-6">
      <div
        className={`relative overflow-hidden rounded-3xl border border-snow/10 ${
          creator.performing ? "fans-stage" : ""
        }`}
      >
        <div className="live-scan relative h-56 overflow-hidden sm:h-72">
          <div className="fans-sway absolute inset-[-10%]">
            {creator.frames.slice(0, 3).map((src, i) => (
              <div
                key={src}
                className={`absolute inset-0 bg-cover bg-center fans-frame${
                  i > 0 ? ` fans-frame-${i + 1}` : ""
                }`}
                style={{ backgroundImage: `url('${src}')` }}
              />
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" />

          {floats.map((f) => (
            <div
              key={f.id}
              className="tip-float absolute bottom-24 z-20 rounded-full bg-coral/90 px-3 py-1 text-xs font-bold text-void shadow-lg"
              style={{ left: `${f.x}%` }}
            >
              {f.label}
            </div>
          ))}

          {bubble && creator.performing && (
            <div className="chat-slide absolute left-4 right-4 top-14 z-20 max-w-md rounded-2xl border border-champagne/30 bg-void/85 px-4 py-3 text-sm backdrop-blur">
              <p className="text-[0.65rem] uppercase tracking-[0.14em] text-champagne">
                Creator talking
              </p>
              <p className="mt-1">{bubble}</p>
            </div>
          )}

          <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2">
            {creator.performing ? (
              <span className="inline-flex items-center gap-1.5 rounded bg-coral px-2 py-1 text-[0.65rem] font-bold uppercase text-void">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-void" />
                {privateMode ? "Private" : "Live show"}
              </span>
            ) : creator.online ? (
              <span className="rounded bg-emerald-400 px-2 py-1 text-[0.65rem] font-bold uppercase text-void">
                Online
              </span>
            ) : null}
            {creator.performing && (
              <span className="viewer-pop rounded bg-black/60 px-2 py-1 text-xs backdrop-blur">
                {viewers.toLocaleString()} watching
              </span>
            )}
            {talking && creator.performing && (
              <span className="inline-flex items-center gap-1.5 rounded bg-black/60 px-2 py-1 text-[0.65rem] text-champagne backdrop-blur">
                <span className="talk-meter" aria-hidden>
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                Moving
              </span>
            )}
          </div>
        </div>

        <div className="relative -mt-12 flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <div
              className={`h-24 w-24 rounded-2xl border-2 border-void bg-cover bg-center shadow-lg ${
                creator.performing ? "fans-sway" : ""
              }`}
              style={{ backgroundImage: `url('${creator.avatar}')` }}
            />
            <div>
              <p className="font-[family-name:var(--font-syne)] text-2xl font-semibold">
                {creator.name}
                {creator.verified ? " ✓" : ""}
              </p>
              <p className="text-sm text-haze">
                @{creator.handle} · {creator.city} · {creator.age}
              </p>
              <p className="mt-1 text-xs text-champagne">
                {creator.subscribers.toLocaleString()} subscribers · {openCount}/
                {creator.posts.length} posts unlocked
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-snow/15 px-3 py-1.5 text-xs text-haze">
              {sparks} Sparks
            </span>
            {!subscribed ? (
              <button
                type="button"
                onClick={subscribe}
                className="btn-modern rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-void"
              >
                Subscribe · R{creator.priceMonthlyZar}/mo
              </button>
            ) : (
              <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300">
                Subscribed
              </span>
            )}
            {creator.performing && !privateMode && (
              <button
                type="button"
                onClick={startPrivate}
                className="btn-modern rounded-full border border-champagne/50 px-4 py-2.5 text-sm font-semibold text-champagne"
              >
                Private show · {creator.privateShowSparks}
              </button>
            )}
            <Link
              href="/pricing"
              className="btn-modern rounded-full border border-snow/20 px-4 py-2.5 text-sm"
            >
              Buy Sparks
            </Link>
          </div>
        </div>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed text-haze">{creator.bio}</p>

      {status && (
        <p className="rounded-2xl border border-champagne/30 bg-champagne/10 px-4 py-2 text-sm text-champagne">
          {status}
        </p>
      )}

      {tipFlash && (
        <p className="animate-rise text-center font-[family-name:var(--font-syne)] text-lg text-coral">
          {tipFlash}
        </p>
      )}

      <section className="rounded-3xl border border-snow/10 bg-void-elevated p-4">
        <h2 className="font-[family-name:var(--font-syne)] text-lg font-semibold">
          Tip {creator.name}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {creator.tipMenu.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => tip(item.sparks, item.label)}
              className="btn-modern rounded-full border border-snow/20 px-4 py-2 text-xs font-semibold hover:border-coral hover:text-coral"
            >
              {item.label} · {item.sparks}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
          Exclusive feed
        </h2>
        {creator.posts.map((post) => {
          const open = canView(post, subscribed, unlocked);
          return (
            <article
              key={post.id}
              className="overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div
                  className={`absolute inset-0 bg-cover bg-center ${
                    open && post.moving !== false ? "fans-sway" : ""
                  } ${open ? "" : "scale-105 blur-xl"}`}
                  style={{ backgroundImage: `url('${post.media}')` }}
                />
                {open && post.moving && (
                  <div className="live-scan pointer-events-none absolute inset-0" />
                )}
                {!open && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-void/55 px-6 text-center backdrop-blur-sm">
                    <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
                      {post.access === "ppv"
                        ? "Pay per view"
                        : "Subscribers only"}
                    </p>
                    <p className="mt-2 max-w-sm text-sm text-snow/90">
                      {post.access === "ppv"
                        ? `Unlock for ${post.ppvSparks} Sparks — or subscribe for all drops.`
                        : `Subscribe for R${creator.priceMonthlyZar}/mo to unlock.`}
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      {post.access === "ppv" && (
                        <button
                          type="button"
                          onClick={() => unlock(post)}
                          className="btn-modern rounded-full bg-champagne px-5 py-2.5 text-sm font-semibold text-void"
                        >
                          Unlock · {post.ppvSparks} Sparks
                        </button>
                      )}
                      {!subscribed && (
                        <button
                          type="button"
                          onClick={subscribe}
                          className="btn-modern rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-void"
                        >
                          Subscribe
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between gap-3 p-4">
                <div>
                  <p className="text-sm text-snow/90">{post.caption}</p>
                  <p className="mt-1 text-xs text-haze">
                    {post.postedAt} · {post.likes.toLocaleString()} likes ·{" "}
                    {post.access}
                    {post.moving ? " · moving" : ""}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
