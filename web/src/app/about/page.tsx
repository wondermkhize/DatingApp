import Link from "next/link";
import { CreditsFooter } from "@/components/CreditsFooter";
import { PartnerBadge } from "@/components/PartnerBadge";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-void text-snow">
      <div className="relative overflow-hidden border-b border-snow/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(242,193,78,0.12),transparent_50%)]" />
        <SiteHeader />
        <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 md:px-10">
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-champagne">
            About & credits
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-syne)] text-4xl font-semibold tracking-tight md:text-5xl">
            Who builds {BRAND.name}
          </h1>
          <p className="mt-4 max-w-2xl text-haze md:text-lg">
            Professional dating product for web and mobile — with clear
            ownership and respect for the original foundation.
          </p>
          <div className="mt-8">
            <PartnerBadge />
          </div>
        </section>
      </div>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2 md:px-10">
        <article className="rounded-3xl border border-snow/10 bg-void-elevated p-8">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
            Owner & partner
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-syne)] text-2xl font-semibold">
            {BRAND.owner.name}
          </h2>
          <p className="mt-2 text-haze">{BRAND.owner.role}</p>
          <p className="mt-5 text-sm leading-relaxed text-snow/80">
            Mhlengi leads Diligent Dev as owner and partner for {BRAND.name} —
            product direction, delivery, and go-to-market for clients and
            members. Ops oversight runs from the Monitor dashboard.
          </p>
          <Link
            href="/monitor"
            className="btn-modern mt-6 inline-flex rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-void"
          >
            Open monitor
          </Link>
        </article>

        <article className="rounded-3xl border border-snow/10 bg-void-elevated p-8">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
            Original repository
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-syne)] text-2xl font-semibold">
            {BRAND.originalRepo.name}
          </h2>
          <p className="mt-2 text-haze">{BRAND.originalRepo.role}</p>
          <p className="mt-5 text-sm leading-relaxed text-snow/80">
            This project started from the dating-app repository provided by
            Wonder Mkhize. Halo rebuilds that foundation into a modern Next.js
            web + mobile product with Live cams, Halo Fans, AI, and monetization.
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10">
        <Link
          href="/"
          className="text-sm text-haze transition hover:text-snow"
        >
          ← Back to Halo
        </Link>
      </section>

      <CreditsFooter />
    </main>
  );
}
