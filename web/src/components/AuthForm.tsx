"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { PartnerBadge } from "./PartnerBadge";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      password: String(form.get("password") || ""),
    };

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      setError(data?.error || "Something went wrong.");
      return;
    }

    router.push("/discover");
    router.refresh();
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-void px-6 py-16 text-snow">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,107,0.18),transparent_45%)]" />
      <div className="animate-rise-scale relative w-full max-w-md">
        <Link
          href="/"
          className="font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight"
        >
          Halo
        </Link>
        <h1 className="mt-6 font-[family-name:var(--font-syne)] text-2xl font-semibold">
          {mode === "login" ? "Welcome back" : "Create your Halo"}
        </h1>
        <p className="mt-2 text-sm text-haze">
          Cookie-secured session · partnered with Diligent Dev
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          {mode === "register" && (
            <label className="block text-sm">
              <span className="text-haze">Name</span>
              <input
                name="name"
                required
                className="mt-1.5 w-full rounded-xl border border-snow/15 bg-void-elevated px-4 py-3 outline-none transition focus:border-coral"
              />
            </label>
          )}
          <label className="block text-sm">
            <span className="text-haze">Email</span>
            <input
              name="email"
              type="email"
              required
              className="mt-1.5 w-full rounded-xl border border-snow/15 bg-void-elevated px-4 py-3 outline-none transition focus:border-coral"
            />
          </label>
          <label className="block text-sm">
            <span className="text-haze">Password</span>
            <input
              name="password"
              type="password"
              minLength={6}
              required
              className="mt-1.5 w-full rounded-xl border border-snow/15 bg-void-elevated px-4 py-3 outline-none transition focus:border-coral"
            />
          </label>

          {error && <p className="text-sm text-coral">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="btn-modern w-full rounded-full bg-coral py-3.5 text-sm font-semibold text-void shadow-[0_12px_36px_rgba(255,107,107,0.28)] hover:bg-coral-deep hover:text-snow disabled:opacity-60"
          >
            {loading
              ? "Working…"
              : mode === "login"
                ? "Sign in"
                : "Join Halo"}
          </button>
        </form>

        <p className="mt-5 text-sm text-haze">
          {mode === "login" ? (
            <>
              New here?{" "}
              <Link href="/register" className="text-snow underline">
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="text-snow underline">
                Sign in
              </Link>
            </>
          )}
        </p>

        <div className="mt-10">
          <PartnerBadge compact />
        </div>
      </div>
    </main>
  );
}
