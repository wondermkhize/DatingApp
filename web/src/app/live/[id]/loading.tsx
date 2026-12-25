import { AppShell } from "@/components/AppShell";

export default function LiveRoomLoading() {
  return (
    <AppShell title="Live room" subtitle="Loading cam…">
      <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
        Opening room…
      </div>
    </AppShell>
  );
}
