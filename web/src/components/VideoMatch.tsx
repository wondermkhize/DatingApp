"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProfileCard, demoProfiles } from "@/lib/profiles";

type Phase = "idle" | "searching" | "connected";

const pool = demoProfiles.filter((p) => p.verified);

export function VideoMatch() {
  const localRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [partner, setPartner] = useState<ProfileCard | null>(null);
  const [camError, setCamError] = useState("");
  const [muted, setMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [chat, setChat] = useState<{ from: "you" | "them"; text: string }[]>(
    [],
  );
  const [draft, setDraft] = useState("");
  const searchTimer = useRef<number | null>(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (localRef.current) localRef.current.srcObject = null;
  }, []);

  const startCamera = useCallback(async () => {
    setCamError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: true,
      });
      streamRef.current = stream;
      if (localRef.current) {
        localRef.current.srcObject = stream;
        await localRef.current.play().catch(() => undefined);
      }
    } catch {
      setCamError(
        "Camera permission needed for video dating. Allow access and try again.",
      );
    }
  }, []);

  useEffect(() => {
    return () => {
      if (searchTimer.current) window.clearTimeout(searchTimer.current);
      stopCamera();
    };
  }, [stopCamera]);

  async function startMatch() {
    await startCamera();
    setPhase("searching");
    setPartner(null);
    setChat([]);
    if (searchTimer.current) window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => {
      const next = pool[Math.floor(Math.random() * pool.length)];
      setPartner(next);
      setPhase("connected");
      setChat([
        {
          from: "them",
          text: `Hey — I’m ${next.name} from ${next.city}. What’s your vibe tonight?`,
        },
      ]);
    }, 1600 + Math.random() * 1200);
  }

  function nextMatch() {
    setPhase("searching");
    setPartner(null);
    setChat([]);
    if (searchTimer.current) window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => {
      const next = pool[Math.floor(Math.random() * pool.length)];
      setPartner(next);
      setPhase("connected");
      setChat([
        {
          from: "them",
          text: `Matched with ${next.name}. Say something real — not just hey.`,
        },
      ]);
    }, 900 + Math.random() * 900);
  }

  function endMatch() {
    if (searchTimer.current) window.clearTimeout(searchTimer.current);
    setPhase("idle");
    setPartner(null);
    setChat([]);
    stopCamera();
  }

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    streamRef.current?.getAudioTracks().forEach((t) => {
      t.enabled = !next;
    });
  }

  function toggleCam() {
    const next = !camOff;
    setCamOff(next);
    streamRef.current?.getVideoTracks().forEach((t) => {
      t.enabled = !next;
    });
  }

  function sendChat(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setChat((c) => [...c, { from: "you", text: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated sm:aspect-video lg:aspect-[4/3]">
          {partner && phase === "connected" ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${partner.photo}')` }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(255,107,107,0.15),transparent_55%)]">
              <p className="animate-pulse-soft font-[family-name:var(--font-syne)] text-lg text-snow/80">
                {phase === "searching"
                  ? "Finding someone verified…"
                  : "Your match appears here"}
              </p>
            </div>
          )}
          {partner && phase === "connected" && (
            <div className="absolute left-3 top-3 rounded-full bg-void/70 px-3 py-1 text-xs backdrop-blur">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-coral" />
              {partner.name}, {partner.age} · {partner.city}
            </div>
          )}
          {phase === "searching" && (
            <div className="absolute inset-x-0 bottom-4 text-center text-xs uppercase tracking-[0.2em] text-champagne">
              Searching live…
            </div>
          )}
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated sm:aspect-video lg:aspect-[4/3]">
          <video
            ref={localRef}
            muted
            playsInline
            autoPlay
            className={`absolute inset-0 h-full w-full object-cover ${camOff ? "opacity-0" : "opacity-100"}`}
          />
          {camOff && (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-haze">
              Camera off
            </div>
          )}
          <div className="absolute left-3 top-3 rounded-full bg-void/70 px-3 py-1 text-xs backdrop-blur">
            You
          </div>
        </div>
      </div>

      {camError && (
        <p className="rounded-2xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
          {camError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        {phase === "idle" && (
          <button
            type="button"
            onClick={startMatch}
            className="btn-modern rounded-full bg-coral px-8 py-3.5 text-sm font-semibold text-void shadow-[0_12px_36px_rgba(255,107,107,0.35)]"
          >
            Start video match
          </button>
        )}
        {phase !== "idle" && (
          <>
            <button
              type="button"
              onClick={nextMatch}
              className="btn-modern rounded-full bg-champagne px-6 py-3 text-sm font-semibold text-void"
            >
              Next
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="btn-modern rounded-full border border-snow/25 px-5 py-3 text-sm"
            >
              {muted ? "Unmute" : "Mute"}
            </button>
            <button
              type="button"
              onClick={toggleCam}
              className="btn-modern rounded-full border border-snow/25 px-5 py-3 text-sm"
            >
              {camOff ? "Cam on" : "Cam off"}
            </button>
            <button
              type="button"
              onClick={endMatch}
              className="btn-modern rounded-full border border-coral/50 px-5 py-3 text-sm text-coral"
            >
              End
            </button>
          </>
        )}
      </div>

      {phase === "connected" && partner && (
        <div className="animate-rise-scale grid gap-4 rounded-3xl border border-snow/10 bg-void-elevated p-4 md:grid-cols-[1fr_0.9fr] md:p-5">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.16em] text-champagne">
              Live chat
            </p>
            <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
              {chat.map((m, i) => (
                <p
                  key={`${m.text}-${i}`}
                  className={`rounded-2xl px-3 py-2 text-sm ${
                    m.from === "you"
                      ? "ml-8 bg-coral/20 text-snow"
                      : "mr-8 bg-void text-snow/85"
                  }`}
                >
                  {m.text}
                </p>
              ))}
            </div>
            <form onSubmit={sendChat} className="mt-3 flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Say something specific…"
                className="flex-1 rounded-full border border-snow/15 bg-void px-4 py-2.5 text-sm outline-none focus:border-coral"
              />
              <button
                type="submit"
                className="btn-modern rounded-full bg-coral px-4 py-2 text-sm font-semibold text-void"
              >
                Send
              </button>
            </form>
          </div>
          <div className="rounded-2xl border border-snow/10 bg-void/50 p-4">
            <p className="font-[family-name:var(--font-syne)] text-lg font-semibold">
              {partner.name}
            </p>
            <p className="text-sm text-haze">
              {partner.job} · {partner.intent}
            </p>
            <p className="mt-3 text-sm text-snow/80">{partner.bio}</p>
            <p className="mt-3 text-xs text-haze">
              Safety: report / skip anytime. Meet in public if you go offline.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
