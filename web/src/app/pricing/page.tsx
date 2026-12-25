import Link from "next/link";
import { CheckoutButton } from "@/components/CheckoutButton";
import { CreditsFooter } from "@/components/CreditsFooter";
import { PartnerBadge } from "@/components/PartnerBadge";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import { plans, revenueStreams, sparkPacks } from "@/lib/monetization";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-void text-snow">
      <div className="relative overflow-hidden border-b border-snow/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,107,0.16),transparent_50%)]" />
        <SiteHeader />
        <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 md:px-10">
          <p className="animate-rise text-[0.7rem] uppercase tracking-[0.22em] text-champagne">
            {BRAND.name} · Monetization
          </p>
          <h1 className="animate-rise-delay mt-4 max-w-3xl font-[family-name:var(--font-syne)] text-4xl font-semibold tracking-tight md:text-5xl">
            Built to launch. Built to make money.
          </h1>
          <p className="animate-rise-delay-2 mt-4 max-w-2xl text-haze md:text-lg">
            Dating plans, Halo Fans creator subs, Sparks tips/PPV, and Boosts —
            the stack Stripchat + OnlyFans + Hinge use. Brand stays {BRAND.name}.
            Partner: {BRAND.partner}.
          </p>
          <div className="animate-rise-delay-3 mt-8">
            <PartnerBadge />
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold">
          Membership plans
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <article
              key={plan.id}
              className={`animate-rise-scale rounded-3xl border p-6 stagger-${i + 1} ${
                plan.popular
                  ? "border-coral/50 bg-void-elevated shadow-[0_20px_60px_rgba(255,107,107,0.12)]"
                  : "border-snow/10 bg-void-elevated"
              }`}
            >
              {plan.popular && (
                <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-coral">
                  Most popular
                </p>
              )}
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-haze">{plan.blurb}</p>
              <p className="mt-5 font-[family-name:var(--font-syne)] text-4xl font-bold">
                R{plan.priceMonthlyZar}
                <span className="text-base font-normal text-haze">/mo</span>
              </p>
              <ul className="mt-5 space-y-2 text-sm text-snow/80">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-champagne">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {plan.id === "free" ? (
                  <Link
                    href="/register"
                    className="btn-modern block rounded-full border border-snow/25 py-3 text-center text-sm font-semibold"
                  >
                    Start free
                  </Link>
                ) : (
                  <CheckoutButton
                    productId={plan.id}
                    kind="plan"
                    label={`Get ${plan.name}`}
                    className={
                      plan.popular
                        ? "bg-coral text-void"
                        : "border border-snow/25 text-snow"
                    }
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-snow/10 bg-void-elevated/40 px-6 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold">
                Sparks for Live & Fans
              </h2>
              <p className="mt-2 max-w-xl text-haze">
                Tip Live hosts, unlock PPV drops, tip creators — platform takes a
                cut. Repeat revenue.
              </p>
            </div>
            <Link
              href="/creators"
              className="btn-modern rounded-full border border-champagne/40 px-5 py-2.5 text-sm font-semibold text-champagne"
            >
              Open Halo Fans
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {sparkPacks.map((pack, i) => (
              <article
                key={pack.id}
                className={`animate-rise-scale rounded-3xl border border-snow/10 bg-void p-5 stagger-${i + 1}`}
              >
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-champagne">
                  {pack.label}
                </p>
                <p className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold">
                  {pack.sparks}
                  <span className="text-base text-haze"> Sparks</span>
                </p>
                {pack.bonus && (
                  <p className="mt-1 text-xs text-coral">{pack.bonus}</p>
                )}
                <p className="mt-3 text-sm text-haze">R{pack.priceZar}</p>
                <div className="mt-4">
                  <CheckoutButton
                    productId={pack.id}
                    kind="sparks"
                    label="Buy pack"
                    className="bg-champagne text-void"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold">
          How {BRAND.name} makes money
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {revenueStreams.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-snow/10 bg-void-elevated p-5"
            >
              <h3 className="font-semibold text-snow">{item.title}</h3>
              <p className="mt-2 text-sm text-haze">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-haze">
          * Creator payouts ship with Stripe Connect at go-live. Demo checkout
          works now; add keys before public launch.
        </p>
        <p className="mt-4 text-sm text-haze">
          {BRAND.owner.name} · {BRAND.partner} · Foundation:{" "}
          {BRAND.originalRepo.name}
        </p>
      </section>

      <CreditsFooter />
    </main>
  );
}
