import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="animate-fade-in absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <Link
          href="/"
          className="font-[family-name:var(--font-syne)] text-2xl font-bold tracking-tight text-snow transition duration-300 hover:opacity-90 md:text-3xl"
        >
          Halo
        </Link>
        <nav className="flex items-center gap-3 text-sm md:gap-5">
          <Link
            href="/discover"
            className="hidden text-snow/80 transition duration-300 hover:text-snow sm:inline"
          >
            Discover
          </Link>
          <Link
            href="/live"
            className="hidden text-snow/80 transition duration-300 hover:text-snow md:inline"
          >
            Live
          </Link>
          <Link
            href="/creators"
            className="hidden text-snow/80 transition duration-300 hover:text-snow md:inline"
          >
            Fans
          </Link>
          <Link
            href="/pricing"
            className="hidden text-snow/80 transition duration-300 hover:text-snow md:inline"
          >
            Pricing
          </Link>
          <Link
            href="/monitor"
            className="hidden text-snow/80 transition duration-300 hover:text-snow lg:inline"
          >
            Monitor
          </Link>
          <Link
            href="/login"
            className="btn-modern rounded-full border border-snow/30 px-4 py-2 text-snow/90 hover:border-snow hover:bg-snow/10"
          >
            Sign in
          </Link>
          <Link
            href="/pricing"
            className="btn-modern rounded-full bg-coral px-4 py-2 font-medium text-void shadow-[0_8px_28px_rgba(255,107,107,0.28)] hover:bg-coral-deep hover:text-snow"
          >
            Go Plus
          </Link>
        </nav>
      </div>
    </header>
  );
}
