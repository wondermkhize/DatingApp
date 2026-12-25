import Link from "next/link";
import { DiligentLogo } from "./DiligentLogo";

const links = [
  { href: "/discover", label: "Discover" },
  { href: "/live", label: "Live" },
  { href: "/creators", label: "Fans" },
  { href: "/likes", label: "Likes" },
  { href: "/matches", label: "Matches" },
  { href: "/messages", label: "Chat" },
  { href: "/profile", label: "Profile" },
];

export function AppShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="min-h-screen bg-void text-snow">
      <header className="animate-fade-in sticky top-0 z-30 border-b border-snow/10 bg-void/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-4 md:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="font-[family-name:var(--font-syne)] text-xl font-bold tracking-tight transition hover:opacity-90"
            >
              Halo
            </Link>
            <nav className="hidden gap-4 text-sm text-haze xl:flex">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition duration-300 hover:text-snow"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <DiligentLogo size="sm" className="hidden sm:inline-flex" />
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-8 pb-24 md:px-6 md:py-10 xl:pb-10">
        <h1 className="animate-rise font-[family-name:var(--font-syne)] text-3xl font-semibold tracking-tight md:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-rise-delay mt-3 max-w-2xl text-haze">{subtitle}</p>
        )}
        <div className="animate-rise-delay mt-8">{children}</div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-snow/10 bg-void/95 backdrop-blur xl:hidden">
        <div className="grid grid-cols-7 text-center text-[0.55rem] text-haze">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-0.5 py-3 transition active:scale-95"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
