import Link from "next/link";
import { DiligentLogo } from "./DiligentLogo";
import { BRAND } from "@/lib/brand";

export function CreditsFooter() {
  return (
    <footer className="border-t border-snow/10 bg-void px-6 py-14 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-[family-name:var(--font-syne)] text-2xl font-bold">
            {BRAND.name}
          </p>
          <p className="mt-2 max-w-sm text-sm text-haze">{BRAND.tagline}</p>
          <div className="mt-5">
            <DiligentLogo size="sm" />
          </div>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
            Diligent Dev
          </p>
          <p className="mt-3 font-semibold text-snow">{BRAND.owner.name}</p>
          <p className="mt-1 text-sm text-haze">{BRAND.owner.role}</p>
        </div>

        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
            Foundation
          </p>
          <p className="mt-3 font-semibold text-snow">
            {BRAND.originalRepo.name}
          </p>
          <p className="mt-1 text-sm text-haze">{BRAND.originalRepo.role}</p>
          <p className="mt-4 text-sm text-haze">
            This product continues from the dating-app repo shared by Wonder
            Mkhize — rebuilt for web, mobile, live, and launch.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-snow/10 pt-6 text-xs text-haze">
        <p>
          © 2026 {BRAND.name} · {BRAND.partner}
        </p>
        <div className="flex gap-4">
          <Link href="/pricing" className="hover:text-snow">
            Pricing
          </Link>
          <Link href="/monitor" className="hover:text-snow">
            Monitor
          </Link>
          <Link href="/about" className="hover:text-snow">
            About & credits
          </Link>
          <Link href="/live" className="hover:text-snow">
            Live
          </Link>
          <Link href="/creators" className="hover:text-snow">
            Fans
          </Link>
        </div>
      </div>
    </footer>
  );
}
