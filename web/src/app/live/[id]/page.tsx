import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgeGate } from "@/components/AgeGate";
import { AppShell } from "@/components/AppShell";
import { LiveRoomStage } from "@/components/LiveRoomStage";
import { liveRooms } from "@/lib/live";

async function LiveRoomBody({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = liveRooms.find((r) => r.id === id);
  if (!room) notFound();

  return (
    <AppShell
      title={room.hostName}
      subtitle={`${room.title} · ${room.mode} · tip menu & private`}
    >
      <AgeGate>
        <div className="mb-4">
          <Link
            href="/live"
            className="text-sm text-haze transition hover:text-snow"
          >
            ← All live cams
          </Link>
        </div>
        <LiveRoomStage room={room} />
      </AgeGate>
    </AppShell>
  );
}

export default function LiveRoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <AppShell title="Live room" subtitle="Loading cam…">
          <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
            Opening room…
          </div>
        </AppShell>
      }
    >
      <LiveRoomBody params={params} />
    </Suspense>
  );
}
