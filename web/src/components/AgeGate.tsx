"use client";

import { useEffect, useState } from "react";

const DEFAULT_KEY = "halo_live_18";

export function AgeGate({
  children,
  storageKey = DEFAULT_KEY,
  title = "Halo Live is for adults",
  body = "Live cams with voice, body, and nude tip shows. Confirm you are 18 or older.",
}: {
  children: React.ReactNode;
  storageKey?: string;
  title?: string;
  body?: string;
}) {
  const [ok, setOk] = useState<boolean | null>(null);

  useEffect(() => {
    setOk(window.localStorage.getItem(storageKey) === "1");
  }, [storageKey]);

  if (ok === null) {
    return (
      <div className="rounded-3xl border border-snow/10 bg-void-elevated p-10 text-center text-haze">
        Loading…
      </div>
    );
  }

  if (!ok) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-coral/40 bg-void-elevated p-8 text-center">
        <p className="text-[0.68rem] uppercase tracking-[0.2em] text-coral">
          18+ only
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-syne)] text-2xl font-semibold">
          {title}
        </h2>
        <p className="mt-3 text-sm text-haze">{body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              window.localStorage.setItem(storageKey, "1");
              setOk(true);
            }}
            className="btn-modern rounded-full bg-coral px-6 py-3 text-sm font-semibold text-void"
          >
            I am 18+
          </button>
          <a
            href="/"
            className="btn-modern rounded-full border border-snow/25 px-6 py-3 text-sm"
          >
            Exit
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
