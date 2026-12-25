import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { AgeGate } from "@/components/AgeGate";
import { CreatorStudio } from "@/components/CreatorStudio";
import { getCreator } from "@/lib/creators";

async function CreatorBody({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const creator = getCreator(id);
  if (!creator) notFound();

  return (
    <AppShell
      title={creator.name}
      subtitle={`@${creator.handle} · Halo Fans · tips, PPV & monthly sub`}
    >
      <AgeGate
        storageKey="halo_fans_18"
        title="Halo Fans is for adults"
        body="Creator subscriptions, exclusive posts, and tips. Confirm you are 18 or older."
      >
        <div className="mb-6">
          <Link
            href="/creators"
            className="text-sm text-champagne hover:underline"
          >
            ← All creators
          </Link>
        </div>
        <CreatorStudio creator={creator} />
      </AgeGate>
    </AppShell>
  );
}

export default function CreatorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <AppShell title="Creator" subtitle="Loading Halo Fans…">
          <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
            Opening studio…
          </div>
        </AppShell>
      }
    >
      <CreatorBody params={params} />
    </Suspense>
  );
}
