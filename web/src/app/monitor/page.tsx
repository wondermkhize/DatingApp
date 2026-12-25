import Link from "next/link";
import { CreditsFooter } from "@/components/CreditsFooter";
import { DiligentLogo } from "@/components/DiligentLogo";
import { MonitorDashboard } from "@/components/MonitorDashboard";
import { BRAND } from "@/lib/brand";

export default function MonitorPage() {
  return (
    <main className="min-h-screen bg-void text-snow">
      <header className="border-b border-snow/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-[family-name:var(--font-syne)] text-xl font-bold"
            >
              {BRAND.name}
            </Link>
            <span className="rounded-full bg-coral/20 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-coral">
              Monitor
            </span>
          </div>
          <DiligentLogo size="sm" />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <h1 className="font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight md:text-4xl">
          Operations monitor
        </h1>
        <p className="mt-3 max-w-2xl text-haze">
          For {BRAND.owner.name} and {BRAND.partner} — watch Live rooms, safety
          reports, members, and revenue signals in one place.
        </p>
        <div className="mt-8">
          <MonitorDashboard />
        </div>
      </section>

      <CreditsFooter />
    </main>
  );
}
