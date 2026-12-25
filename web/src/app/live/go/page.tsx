import Link from "next/link";
import { AgeGate } from "@/components/AgeGate";
import { AppShell } from "@/components/AppShell";
import { LiveRoomStage } from "@/components/LiveRoomStage";
import { liveRooms, type LiveRoom } from "@/lib/live";

export default function GoLivePage() {
  const base = liveRooms[0];
  const room: LiveRoom = {
    ...base,
    id: "room-you",
    hostName: "You",
    title: "Your public show · 6-cam studio",
    topic: "Host",
    viewers: 12,
    mode: "public",
    goalLabel: "Goal: first private unlock",
    goalCurrent: 10,
    goalTarget: 200,
    privatePrice: 100,
    tags: ["New", "HD"],
    frames: base.frames,
    thumbnail: base.thumbnail,
    gender: base.gender,
    age: 26,
  };

  return (
    <AppShell
      title="Go live"
      subtitle="StreamGTS-style multi-cam studio — up to 6 angles, tips, private. No webcam required."
    >
      <AgeGate>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Link
            href="/live"
            className="text-sm text-haze transition hover:text-snow"
          >
            ← Live cams
          </Link>
          <span className="rounded-full bg-coral/20 px-3 py-1 text-xs font-semibold text-coral">
            Host · 6 cams
          </span>
        </div>
        <LiveRoomStage room={room} isHost />
      </AgeGate>
    </AppShell>
  );
}
