"use client";

import Link from "next/link";
import { AgeGate } from "@/components/AgeGate";
import { AppShell } from "@/components/AppShell";
import { CamGrid } from "@/components/CamGrid";

export default function LivePage() {
  return (
    <AppShell
      title="Halo Live"
      subtitle="Voice · body · nude tip stages · host talks out loud. No webcam. 18+."
    >
      <AgeGate>
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <Link
            href="/live/go"
            className="btn-modern rounded-full border border-champagne/40 px-5 py-2.5 text-sm font-semibold text-champagne"
          >
            Go live · 6 cams
          </Link>
          <Link
            href="/creators"
            className="btn-modern rounded-full border border-snow/20 px-5 py-2.5 text-sm"
          >
            Tube / Fans
          </Link>
          <Link
            href="/pricing"
            className="btn-modern rounded-full border border-snow/20 px-5 py-2.5 text-sm"
          >
            Buy Sparks
          </Link>
        </div>
        <CamGrid />
      </AgeGate>
    </AppShell>
  );
}
