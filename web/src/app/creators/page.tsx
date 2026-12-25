"use client";

import Link from "next/link";
import { useState } from "react";
import { AgeGate } from "@/components/AgeGate";
import { AppShell } from "@/components/AppShell";
import { CreatorGrid } from "@/components/CreatorGrid";
import { TubeBrowse } from "@/components/TubeBrowse";

type Tab = "tube" | "creators";

export default function CreatorsPage() {
  const [tab, setTab] = useState<Tab>("tube");

  return (
    <AppShell
      title="Halo Fans"
      subtitle="XVideos-style tube browse + OnlyFans creators · PPV · subs · tips. 18+."
    >
      <AgeGate
        storageKey="halo_fans_18"
        title="Halo Fans is for adults"
        body="Creator videos, subscriptions, and tips. Confirm you are 18 or older."
      >
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("tube")}
            className={`btn-modern rounded-full px-5 py-2.5 text-sm font-semibold ${
              tab === "tube"
                ? "bg-coral text-void"
                : "border border-snow/20 text-snow/80"
            }`}
          >
            Videos
          </button>
          <button
            type="button"
            onClick={() => setTab("creators")}
            className={`btn-modern rounded-full px-5 py-2.5 text-sm font-semibold ${
              tab === "creators"
                ? "bg-coral text-void"
                : "border border-snow/20 text-snow/80"
            }`}
          >
            Creators
          </button>
          <Link
            href="/live"
            className="btn-modern rounded-full border border-snow/20 px-5 py-2.5 text-sm"
          >
            Live cams
          </Link>
          <Link
            href="/pricing"
            className="btn-modern rounded-full border border-champagne/40 px-5 py-2.5 text-sm font-semibold text-champagne"
          >
            Buy Sparks
          </Link>
        </div>
        {tab === "tube" ? <TubeBrowse /> : <CreatorGrid />}
      </AgeGate>
    </AppShell>
  );
}
