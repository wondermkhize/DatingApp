"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  hostTalkLines,
  hostTipReplies,
  LiveRoom,
  showStages,
  tipMenu,
} from "@/lib/live";
import { speakHost, stopHostVoice } from "@/lib/voice";

const chatter = [
  { user: "VIP_Jay", text: "Voice talk please", tip: 20 },
  { user: "Sam", text: "Body move!!", tip: 45 },
  { user: "Nova", text: "Nude unlock?", tip: 80 },
  { user: "Lex", text: "Say hi if you see this" },
  { user: "Mika", text: "Show more 🔥", tip: 80 },
  { user: "Theo", text: "Private nude when?" },
  { user: "Ayo", text: "Love your voice" },
  { user: "Rin", text: "Body tip coming", tip: 45 },
];

type FloatTip = { id: number; label: string; x: number };
type ChatMsg = {
  id: string;
  user: string;
  text: string;
  tip?: number;
  host?: boolean;
};

export function LiveRoomStage({
  room,
  isHost = false,
}: {
  room: LiveRoom;
  isHost?: boolean;
}) {
  const chatEndRef = useRef<HTMLDivElement>(null);
  const frames = room.frames?.length ? room.frames : [room.thumbnail];
  const [cam, setCam] = useState(0);
  const [viewers, setViewers] = useState(room.viewers);
  const [viewerPop, setViewerPop] = useState(0);
  const [goal, setGoal] = useState(room.goalCurrent);
  const [mode, setMode] = useState(room.mode);
  const [sparks, setSparks] = useState(600);
  const [talking, setTalking] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [nudeUnlocked, setNudeUnlocked] = useState(false);
  const [bubble, setBubble] = useState(
    `${room.hostName}: Voice on — tip Body / Nude unlock · 18+`,
  );
  const [engage, setEngage] = useState("Voice chat");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "m0",
      user: room.hostName,
      text: "Voice live. Tip Voice talk, Body move, then Nude unlock — I engage.",
      host: true,
    },
    { id: "m1", user: "VIP_Jay", text: "Want voice + body", tip: 20 },
    { id: "m2", user: "Sam", text: "Nude when the goal hits?" },
  ]);
  const [draft, setDraft] = useState("");
  const [floats, setFloats] = useState<FloatTip[]>([]);

  const stage = useMemo(() => {
    let current = showStages[0];
    for (const s of showStages) {
      if (goal >= s.need) current = s;
    }
    return current;
  }, [goal]);

  const pct = Math.min(100, Math.round((goal / room.goalTarget) * 100));
  const activeFrame = frames[cam % frames.length] ?? room.thumbnail;
  const bodyHot = stage.id >= 2;
  const nudeStage = nudeUnlocked || stage.id >= 4 || mode === "private";

  function pushHost(text: string, withVoice = true) {
    setBubble(`${room.hostName}: ${text}`);
    setTalking(true);
    setEngage("Voice");
    setMessages((m) =>
      [
        ...m,
        {
          id: `host-${Date.now()}-${Math.random()}`,
          user: room.hostName,
          text,
          host: true,
        },
      ].slice(-50),
    );
    if (withVoice && voiceOn) speakHost(text, true);
  }

  function spawnFloat(label: string, x: number) {
    const id = Date.now() + Math.random();
    setFloats((f) => [...f, { id, label, x }].slice(-8));
    window.setTimeout(() => {
      setFloats((f) => f.filter((item) => item.id !== id));
    }, 2300);
  }

  useEffect(() => {
    return () => stopHostVoice();
  }, []);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setViewers((v) => {
        const next =
          v + (Math.random() > 0.45 ? 1 : Math.random() > 0.7 ? -1 : 0);
        return Math.max(8, next);
      });
      setViewerPop((n) => n + 1);
      setTalking(true);
      if (bodyHot || Math.random() > 0.55) {
        setCam((c) => (c + 1) % Math.max(frames.length, 1));
      }
    }, bodyHot ? 1400 : 2200);
    return () => window.clearInterval(tick);
  }, [frames.length, bodyHot]);

  useEffect(() => {
    if (mode === "private") return;
    const id = window.setInterval(() => {
      const line = hostTalkLines[Math.floor(Math.random() * hostTalkLines.length)];
      pushHost(line);
    }, 6000 + Math.random() * 3000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, voiceOn]);

  useEffect(() => {
    if (mode === "private") return;
    const id = window.setInterval(() => {
      const line = chatter[Math.floor(Math.random() * chatter.length)];
      setMessages((m) =>
        [
          ...m,
          {
            id: `auto-${Date.now()}-${Math.random()}`,
            user: line.user,
            text: line.text,
            tip: line.tip,
          },
        ].slice(-50),
      );
      if (line.tip) {
        setGoal((g) => Math.min(room.goalTarget, g + Math.floor(line.tip! / 2)));
        spawnFloat(`${line.tip}`, Math.random() * 70 + 10);
        window.setTimeout(() => {
          const key = line.text.toLowerCase().includes("nude")
            ? "Nude unlock"
            : line.text.toLowerCase().includes("body")
              ? "Body move"
              : "Voice talk";
          pushHost(hostTipReplies[key] ?? `Thanks ${line.user} — voice + body live`);
        }, 700);
      }
    }, 3400 + Math.random() * 2400);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, room.goalTarget, voiceOn]);

  useEffect(() => {
    setEngage(stage.label);
    if (stage.id >= 4) setNudeUnlocked(true);
  }, [stage]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    const text = draft.trim();
    setMessages((m) => [
      ...m,
      { id: `you-${Date.now()}`, user: "You", text },
    ]);
    setDraft("");
    window.setTimeout(() => {
      const lower = text.toLowerCase();
      pushHost(
        lower.includes("nude") || lower.includes("naked")
          ? "Nude unlock is on the tip menu — tip to open the body show"
          : lower.includes("voice") || lower.includes("talk")
            ? "Voice talking to you now — tip Voice talk for more"
            : lower.includes("body")
              ? "Body moving — tip Body move"
              : `Heard you — tip Voice / Body / Nude and I’ll go further`,
      );
    }, 650);
  }

  function tip(amount: number, label: string) {
    if (sparks < amount) {
      setMessages((m) => [
        ...m,
        {
          id: `sys-${Date.now()}`,
          user: "System",
          text: "Not enough Sparks — buy more on Pricing.",
        },
      ]);
      return;
    }
    setSparks((s) => s - amount);
    setGoal((g) => Math.min(room.goalTarget, g + amount));
    setViewers((v) => v + Math.ceil(amount / 20));
    setViewerPop((n) => n + 1);
    setMessages((m) => [
      ...m,
      {
        id: `tip-${Date.now()}`,
        user: "You",
        text: `Sent ${label}`,
        tip: amount,
      },
    ]);
    spawnFloat(label, 20 + Math.random() * 50);
    setEngage(label);
    setCam((c) => (c + 1) % Math.max(frames.length, 1));

    if (label === "Nude unlock" || label === "Private nude") {
      setNudeUnlocked(true);
    }
    if (label === "Private nude" || label === "Private show request") {
      setMode("private");
    }

    window.setTimeout(() => {
      pushHost(
        hostTipReplies[label] ??
          `Thanks for ${label} — voice, body, and show are live`,
      );
    }, 400);
  }

  function requestPrivate() {
    tip(Math.max(room.privatePrice, 250), "Private nude");
  }

  const swayClass = nudeStage
    ? "fans-sway-nude"
    : bodyHot
      ? "fans-sway-body"
      : "fans-sway";

  return (
    <div className="grid gap-3 lg:grid-cols-[1.55fr_0.85fr]">
      <div className="space-y-3">
        <div className="live-scan relative min-h-[420px] overflow-hidden rounded-2xl border border-snow/10 bg-black aspect-[9/16] sm:aspect-video lg:min-h-[560px] lg:aspect-auto">
          <div className={`${swayClass} absolute inset-[-8%]`}>
            {frames.slice(0, 3).map((src, i) => (
              <div
                key={`${src}-${i}`}
                className={`absolute inset-0 bg-cover bg-center fans-frame${
                  i > 0 ? ` fans-frame-${i + 1}` : ""
                }`}
                style={{
                  backgroundImage: `url('${i === 0 ? activeFrame : src}')`,
                  opacity: i === 0 ? 1 : undefined,
                }}
              />
            ))}
          </div>

          <div
            className={`pointer-events-none absolute inset-0 z-[5] transition duration-700 ${
              nudeStage ? "nude-veil-open" : "nude-veil"
            }`}
          />

          {!nudeUnlocked && stage.id < 4 && (
            <div className="absolute bottom-28 left-1/2 z-20 w-[90%] max-w-sm -translate-x-1/2 rounded-2xl border border-coral/40 bg-void/80 px-4 py-3 text-center backdrop-blur">
              <p className="text-[0.65rem] uppercase tracking-[0.16em] text-coral">
                Body / nude locked
              </p>
              <p className="mt-1 text-xs text-snow/80">
                Tip <strong>Nude unlock</strong> for full body show · 18+
              </p>
              <button
                type="button"
                onClick={() => tip(160, "Nude unlock")}
                className="btn-modern mt-3 rounded-full bg-coral px-4 py-2 text-xs font-semibold text-void"
              >
                Unlock nude · 160 Sparks
              </button>
            </div>
          )}

          {mode === "private" && !isHost && (
            <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 p-6 text-center backdrop-blur-sm">
              <div className="animate-rise">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-coral">
                  Private nude
                </p>
                <p className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold">
                  {room.hostName} · voice + body private
                </p>
                <button
                  type="button"
                  onClick={() => tip(25, "Knock")}
                  className="btn-modern mt-5 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-void"
                >
                  Knock · 25 Sparks
                </button>
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

          {floats.map((f) => (
            <div
              key={f.id}
              className="tip-float absolute bottom-40 z-20 rounded-full bg-coral/90 px-3 py-1 text-xs font-bold text-void shadow-lg"
              style={{ left: `${f.x}%` }}
            >
              {f.label}
            </div>
          ))}

          {bubble && (
            <div className="chat-slide absolute left-3 right-3 top-16 z-20 mx-auto max-w-md rounded-2xl border border-champagne/30 bg-void/85 px-4 py-3 text-sm text-snow backdrop-blur md:left-4 md:right-auto">
              <p className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.14em] text-champagne">
                <span className="voice-live inline-block h-2 w-2 rounded-full bg-champagne" />
                Voice · host talking
              </p>
              <p className="mt-1 leading-snug">{bubble}</p>
            </div>
          )}

          <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded bg-coral px-2 py-1 text-[0.65rem] font-bold uppercase text-void">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-void" />
              {mode === "private" ? "Private nude" : "Live"}
            </span>
            <span
              key={viewerPop}
              className="viewer-pop rounded bg-black/60 px-2 py-1 text-xs backdrop-blur"
            >
              {viewers.toLocaleString()}
            </span>
            <span className="rounded bg-black/60 px-2 py-1 text-[0.65rem] text-champagne backdrop-blur">
              {stage.label}
            </span>
            {talking && (
              <span className="inline-flex items-center gap-1.5 rounded bg-black/60 px-2 py-1 text-[0.65rem] text-champagne backdrop-blur">
                <span className="talk-meter" aria-hidden>
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                {engage}
              </span>
            )}
            {nudeStage && (
              <span className="rounded bg-coral/90 px-2 py-1 text-[0.65rem] font-bold uppercase text-void">
                Nude
              </span>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-10 p-4">
            <p className="font-[family-name:var(--font-syne)] text-2xl font-semibold">
              {room.hostName}
            </p>
            <p className="text-sm text-snow/80">
              Voice · body · nude stages · {room.title}
            </p>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[0.65rem] text-snow/70">
                <span>Show goal · {stage.label}</span>
                <span>
                  {goal}/{room.goalTarget} · {pct}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-coral to-champagne transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {showStages.map((s) => (
                  <span
                    key={s.id}
                    className={`rounded-full px-2 py-0.5 text-[0.55rem] font-semibold ${
                      stage.id >= s.id
                        ? "bg-coral/30 text-coral"
                        : "bg-white/10 text-white/45"
                    }`}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[0.65rem] uppercase tracking-[0.14em] text-haze">
              Multi-cam · body angles
            </p>
            <button
              type="button"
              onClick={() => {
                setVoiceOn((v) => {
                  if (v) stopHostVoice();
                  return !v;
                });
              }}
              className={`rounded-full px-3 py-1 text-[0.65rem] font-semibold ${
                voiceOn
                  ? "bg-champagne/20 text-champagne"
                  : "border border-snow/20 text-haze"
              }`}
            >
              Voice {voiceOn ? "on" : "off"}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {frames.slice(0, 6).map((src, i) => (
              <button
                key={`${room.id}-cam-${i}`}
                type="button"
                onClick={() => setCam(i)}
                className={`relative aspect-video overflow-hidden rounded-lg border transition ${
                  cam === i
                    ? "border-coral ring-1 ring-coral"
                    : "border-snow/15 opacity-80 hover:opacity-100"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-cover bg-center ${nudeStage ? "" : "blur-[2px]"}`}
                  style={{ backgroundImage: `url('${src}')` }}
                />
                <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1 text-[0.55rem] font-bold text-snow">
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-[420px] flex-col rounded-2xl border border-snow/10 bg-void-elevated lg:min-h-[560px]">
        <div className="flex items-center justify-between border-b border-snow/10 px-4 py-3">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.16em] text-champagne">
              Chat · voice replies
            </p>
            <p className="text-xs text-haze">Your Sparks: {sparks}</p>
          </div>
          <Link href="/pricing" className="text-xs text-coral hover:underline">
            Buy Sparks
          </Link>
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
          {messages.map((m) => (
            <div key={m.id} className="chat-slide text-sm">
              <span
                className={`font-semibold ${
                  m.host ? "text-coral" : "text-champagne"
                }`}
              >
                {m.host ? `★ ${m.user}` : m.user}
              </span>
              {m.tip ? (
                <span className="ml-2 rounded bg-coral/20 px-1.5 py-0.5 text-[0.65rem] font-bold text-coral">
                  {m.tip} Sparks
                </span>
              ) : null}
              <p className="text-snow/85">{m.text}</p>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="border-t border-snow/10 px-3 py-3">
          <p className="mb-2 text-[0.65rem] uppercase tracking-[0.14em] text-haze">
            Tip · voice · body · nude
          </p>
          <div className="flex flex-wrap gap-1.5">
            {tipMenu.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => tip(item.sparks, item.label)}
                className="btn-modern rounded-full border border-snow/15 px-2.5 py-1.5 text-[0.7rem] hover:border-champagne/50 hover:text-champagne"
              >
                {item.label} · {item.sparks}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={requestPrivate}
            className="btn-modern mt-3 w-full rounded-full bg-coral py-2.5 text-sm font-semibold text-void"
          >
            Private nude · {Math.max(room.privatePrice, 250)} Sparks
          </button>
          <form onSubmit={send} className="mt-2 flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask for voice, body, nude…"
              className="flex-1 rounded-full border border-snow/15 bg-void px-4 py-2.5 text-sm outline-none focus:border-coral"
            />
            <button
              type="submit"
              className="btn-modern rounded-full bg-champagne px-4 py-2 text-sm font-semibold text-void"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
