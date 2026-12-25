"use client";

import { useState } from "react";

export function CheckoutButton({
  productId,
  kind,
  label,
  className = "",
}: {
  productId: string;
  kind: "plan" | "sparks";
  label: string;
  className?: string;
}) {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function buy() {
    setLoading(true);
    setStatus("");
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, kind }),
    });
    const data = (await res.json()) as { message?: string; error?: string };
    setLoading(false);
    setStatus(data.message || data.error || "Done");
  }

  return (
    <div>
      <button
        type="button"
        onClick={buy}
        disabled={loading}
        className={`btn-modern w-full rounded-full py-3 text-sm font-semibold disabled:opacity-60 ${className}`}
      >
        {loading ? "Processing…" : label}
      </button>
      {status && <p className="mt-2 text-center text-xs text-haze">{status}</p>}
    </div>
  );
}
