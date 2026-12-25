import Image from "next/image";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { likesYou } from "@/lib/likes";
import { BRAND } from "@/lib/brand";

export default function LikesPage() {
  const preview = likesYou.slice(0, 2);

  return (
    <AppShell
      title="Likes You"
      subtitle={`People who already liked you. Full list unlocks with ${BRAND.name} Plus — core revenue.`}
    >
      <div className="relative">
        <div className="grid gap-4 sm:grid-cols-2">
          {preview.map((item, i) => (
            <article
              key={item.profile.id}
              className={`card-lift animate-rise-scale overflow-hidden rounded-3xl border border-snow/10 bg-void-elevated stagger-${i + 1} ${
                i > 0 ? "blur-[6px] sm:blur-md" : ""
              }`}
            >
              <div className="relative aspect-[5/4]">
                <Image
                  src={item.profile.photo}
                  alt={item.profile.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {item.profile.verified && (
                  <span className="absolute left-3 top-3 rounded-full bg-void/70 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-champagne backdrop-blur">
                    Verified
                  </span>
                )}
              </div>
              <div className="space-y-3 p-5">
                <div>
                  <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
                    {i === 0
                      ? `${item.profile.name}, ${item.profile.age}`
                      : "Someone likes you"}
                  </h2>
                  <p className="text-sm text-haze">
                    {i === 0
                      ? `${item.profile.job} · ${item.profile.city}`
                      : "Unlock with Plus"}
                  </p>
                </div>
                {i === 0 && (
                  <>
                    <p className="text-[0.68rem] uppercase tracking-[0.14em] text-champagne">
                      Liked: {item.likedOn.question}
                    </p>
                    <p className="text-sm text-snow/80">“{item.comment}”</p>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="animate-rise-scale mt-8 rounded-3xl border border-coral/40 bg-[linear-gradient(135deg,rgba(255,107,107,0.14),rgba(21,21,28,0.95))] p-6 md:p-8">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-coral">
            Halo Plus
          </p>
          <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-semibold">
            See everyone who likes you
          </h3>
          <p className="mt-2 max-w-xl text-sm text-haze">
            This is how dating apps monetize. Free users get a teaser — Plus
            unlocks the full grid, unlimited likes, and priority.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="btn-modern rounded-full bg-coral px-6 py-3 text-sm font-semibold text-void"
            >
              Upgrade — R149/mo
            </Link>
            <Link
              href="/pricing"
              className="btn-modern rounded-full border border-champagne/40 px-6 py-3 text-sm font-semibold text-champagne"
            >
              Buy Sparks for Live
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
