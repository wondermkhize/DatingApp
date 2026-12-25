import Image from "next/image";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { demoProfiles } from "@/lib/profiles";

export default function MatchesPage() {
  const matches = demoProfiles.filter((p) => p.verified).slice(0, 3);

  return (
    <AppShell
      title="Matches"
      subtitle="Mutual interest. Start from the note they already liked — not a blank chat."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map((match, i) => (
          <Link
            key={match.id}
            href="/messages"
            className={`card-lift animate-rise-scale group overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated stagger-${i + 1}`}
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={match.photo}
                alt={match.name}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <span className="absolute left-3 top-3 rounded-full bg-void/70 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-champagne backdrop-blur">
                Verified
              </span>
            </div>
            <div className="p-4">
              <p className="font-[family-name:var(--font-syne)] text-lg font-semibold">
                {match.name}, {match.age}
              </p>
              <p className="text-sm text-haze">
                {match.job} · {match.city}
              </p>
              <p className="mt-2 line-clamp-2 text-xs text-snow/70">
                {match.prompts[0].answer}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
