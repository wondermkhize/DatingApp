import { AppShell } from "@/components/AppShell";

export default function CreatorLoading() {
  return (
    <AppShell title="Creator" subtitle="Loading Halo Fans…">
      <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
        Opening studio…
      </div>
    </AppShell>
  );
}
