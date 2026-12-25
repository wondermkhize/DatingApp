import Link from "next/link";
import { CreditsFooter } from "@/components/CreditsFooter";
import { PartnerBadge } from "@/components/PartnerBadge";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";

const pillars = [
  {
    title: "Prompt-first profiles",
    body: "Like Hinge — photos + prompts. Like a specific answer with a comment. The like is the opener.",
  },
  {
    title: "Halo Live cams",
    body: "Stripchat / StreamGTS-style live grid — multi-cam shows, tips, private. Moving cams, no webcam — 18+.",
  },
  {
    title: "Halo Fans",
    body: "Tube-style video browse + creator pages — subs, PPV, tips. Fans keep a cut.",
  },
  {
    title: "Halo AI that earns trust",
    body: "Convo starters and match coaching that tip you — never ghostwrite fake chemistry.",
  },
];


export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-void text-snow">
      <div className="absolute inset-0">
        <div
          className="animate-drift absolute inset-0 scale-105 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=2400&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(11,11,15,0.93)_10%,rgba(11,11,15,0.55)_50%,rgba(11,11,15,0.88)_100%)]" />
        <div className="animate-pulse-soft absolute -left-24 top-24 h-72 w-72 rounded-full bg-coral/28 blur-3xl" />
        <div className="animate-float absolute bottom-10 right-0 h-96 w-96 rounded-full bg-champagne/18 blur-3xl" />
      </div>

      <SiteHeader />

      <section className="relative z-10 flex min-h-screen flex-col justify-end px-6 pb-16 pt-36 md:justify-center md:px-10 md:pb-24 md:pt-28">
        <div className="mx-auto w-full max-w-6xl">
          <p className="animate-rise font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-snow sm:text-7xl md:text-8xl lg:text-9xl">
            Halo
          </p>
          <div className="animate-rise-delay mt-3 h-[2px] w-28 rounded-full brand-underline opacity-90" />
          <h1 className="animate-rise-delay mt-6 max-w-2xl text-2xl font-medium leading-snug text-snow/95 sm:text-3xl md:text-4xl">
            Built to beat lazy swipe apps — for people who want real dates.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-snow/70 md:text-lg">
            Prompt likes, Live cams, Halo Fans creators, AI tips, and Likes You —
            one Next.js product for web, Android, and iOS. Owned with{" "}
            {BRAND.partner} · {BRAND.owner.name}. Foundation from{" "}
            {BRAND.originalRepo.name}.
          </p>

          <div className="animate-rise-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/register"
              className="btn-modern rounded-full bg-coral px-7 py-3.5 text-sm font-semibold text-void shadow-[0_12px_40px_rgba(255,107,107,0.35)] hover:bg-coral-deep hover:text-snow"
            >
              Start free
            </Link>
            <Link
              href="/creators"
              className="btn-modern rounded-full border border-champagne/40 px-7 py-3.5 text-sm font-semibold text-champagne hover:bg-champagne/10"
            >
              Halo Fans
            </Link>
            <Link
              href="/live"
              className="btn-modern rounded-full border border-snow/30 px-7 py-3.5 text-sm font-medium text-snow hover:border-snow hover:bg-snow/10"
            >
              Open Live
            </Link>
          </div>

          <div className="animate-rise-delay-3 mt-12">
            <PartnerBadge />
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-snow/10 bg-void px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-haze">
            Why clients choose Halo
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((item, i) => (
              <article
                key={item.title}
                className={`card-lift animate-rise-scale rounded-3xl border border-snow/10 bg-void-elevated p-6 stagger-${(i % 4) + 1}`}
              >
                <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold text-snow">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-haze">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CreditsFooter />
    </main>
  );
}
