import Link from "next/link";
import { getSession } from "@/lib/auth";
import { LogoutButton } from "./LogoutButton";
import { PartnerBadge } from "./PartnerBadge";
import { BRAND } from "@/lib/brand";

export async function ProfileSession() {
  const user = await getSession();

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="animate-rise-scale rounded-3xl border border-snow/10 bg-void-elevated p-6 md:p-8">
        <p className="text-sm uppercase tracking-[0.18em] text-haze">Account</p>
        <h2 className="mt-3 font-[family-name:var(--font-syne)] text-2xl font-semibold">
          {user?.name ?? "Guest"}
        </h2>
        <p className="mt-2 text-haze">
          {user?.email ?? "Sign in to sync likes, matches, Live, and AI tips."}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {[
            "3 prompts required",
            "Photo verification",
            "Intent on profile",
            "Halo AI + Live + Fans",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-snow/10 bg-void/50 px-4 py-3 text-sm text-snow/85"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {user ? (
            <LogoutButton />
          ) : (
            <Link
              href="/login"
              className="btn-modern rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-void"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/pricing"
            className="btn-modern rounded-full border border-champagne/40 px-5 py-2.5 text-sm font-semibold text-champagne"
          >
            Go Plus
          </Link>
          <Link
            href="/creators"
            className="btn-modern rounded-full border border-snow/25 px-5 py-2.5 text-sm"
          >
            Halo Fans
          </Link>
        </div>
      </section>

      <section className="animate-rise-scale stagger-2 rounded-3xl border border-snow/10 bg-void-elevated p-6 md:p-8">
        <p className="text-sm uppercase tracking-[0.18em] text-haze">
          Ownership
        </p>
        <p className="mt-3 text-sm leading-relaxed text-haze">
          {BRAND.name} is owned with {BRAND.partner}.{" "}
          <span className="text-snow/90">{BRAND.owner.name}</span> —{" "}
          {BRAND.owner.role}. Foundation from {BRAND.originalRepo.name}.
        </p>
        <div className="mt-6">
          <PartnerBadge compact />
        </div>
        <Link
          href="/about"
          className="mt-6 inline-block text-sm text-champagne hover:underline"
        >
          About & credits →
        </Link>
      </section>
    </div>
  );
}
