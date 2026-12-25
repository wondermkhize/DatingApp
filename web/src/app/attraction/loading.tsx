import { AppShell } from "@/components/AppShell";

export default function AttractionLoading() {
  return (
    <AppShell
      title="Attraction AI"
      subtitle="Ranked chemistry for your tastes — scores, reasons, and openers tied to real prompts."
    >
      <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
        Scoring matches…
      </div>
    </AppShell>
  );
}
