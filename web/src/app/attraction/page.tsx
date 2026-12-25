import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { AttractionPanel } from "@/components/AttractionPanel";
import { computeAttraction } from "@/lib/attraction-ai";
import { getSession } from "@/lib/auth";
import { demoProfiles } from "@/lib/profiles";

async function AttractionRanked() {
  const session = await getSession();
  const you = {
    name: session?.name ?? "You",
    interests: ["Music", "Travel", "Food", "Outdoors", "Design"],
    city: "Johannesburg",
  };

  const ranked = demoProfiles
    .map((profile) => ({
      profile,
      attraction: computeAttraction(you, profile),
    }))
    .sort((a, b) => b.attraction.score - a.attraction.score);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {ranked.map(({ profile, attraction }, i) => (
        <article
          key={profile.id}
          className={`animate-rise-scale overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated stagger-${(i % 3) + 1}`}
        >
          <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[220px] aspect-[4/5] sm:aspect-auto">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 40vw"
              />
            </div>
            <div className="space-y-4 p-5">
              <div>
                <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
                  {profile.name}, {profile.age}
                </h2>
                <p className="text-sm text-haze">
                  {profile.job} · {profile.city}
                </p>
              </div>
              <AttractionPanel insight={attraction} compact />
              <p className="text-sm text-snow/75">{attraction.icebreakers[0]}</p>
              <Link
                href="/discover"
                className="btn-modern inline-flex rounded-full bg-coral px-4 py-2 text-xs font-semibold text-void"
              >
                Open in Discover
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function AttractionPage() {
  return (
    <AppShell
      title="Attraction AI"
      subtitle="Ranked chemistry for your tastes — scores, reasons, and openers tied to real prompts."
    >
      <Suspense
        fallback={
          <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
            Scoring matches…
          </div>
        }
      >
        <AttractionRanked />
      </Suspense>
    </AppShell>
  );
}
