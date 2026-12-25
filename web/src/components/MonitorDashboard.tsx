"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { MonitorSnapshot } from "@/lib/monitor";

export function MonitorDashboard() {
  const [data, setData] = useState<MonitorSnapshot | null>(null);
  const [error, setError] = useState("");
  const [tick, setTick] = useState(0);

  const load = useCallback(async () => {
    const res = await fetch("/api/monitor/overview", { cache: "no-store" });
    if (!res.ok) {
      setError("Monitor API blocked. Set MONITOR_KEY only if locking this down.");
      return;
    }
    const json = (await res.json()) as MonitorSnapshot;
    setData(json);
    setError("");
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    load();
    const id = window.setInterval(load, 5000);
    return () => window.clearInterval(id);
  }, [load]);

  if (error && !data) {
    return (
      <p className="rounded-2xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
        {error}
      </p>
    );
  }

  if (!data) {
    return (
      <div className="animate-pulse rounded-3xl border border-snow/10 bg-void-elevated p-10 text-haze">
        Connecting monitor…
      </div>
    );
  }

  const { kpis } = data;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-champagne">
            Diligent Dev · Live ops
          </p>
          <p className="mt-1 text-sm text-haze">
            Owner view · {data.owner} · refresh #{tick} · auto every 5s
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="btn-modern rounded-full border border-snow/20 px-4 py-2 text-sm"
        >
          Refresh now
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {[
          { label: "Live rooms", value: kpis.liveRooms },
          { label: "Live viewers", value: kpis.liveViewers },
          { label: "Fans creators", value: kpis.creators },
          { label: "Fans subs", value: kpis.fansSubscribers },
          { label: "Members", value: kpis.members },
          { label: "Open reports", value: kpis.openReports },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-3xl border border-snow/10 bg-void-elevated p-5"
          >
            <p className="text-[0.68rem] uppercase tracking-[0.16em] text-haze">
              {kpi.label}
            </p>
            <p className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold text-snow">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-snow/10 bg-void-elevated p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
              Live rooms
            </h2>
            <Link href="/live" className="text-xs text-champagne hover:underline">
              Open Live
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-snow/10">
            {data.rooms.map((room) => (
              <li
                key={room.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="font-medium text-snow">
                    {room.hostName}
                    {room.verified ? " · ✓" : ""}
                  </p>
                  <p className="text-sm text-haze">{room.title}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-coral">
                    {room.viewers.toLocaleString()} · {room.mode}
                  </p>
                  <Link
                    href={room.monitorUrl}
                    className="text-xs text-champagne hover:underline"
                  >
                    Watch
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-snow/10 bg-void-elevated p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
              Halo Fans
            </h2>
            <Link
              href="/creators"
              className="text-xs text-champagne hover:underline"
            >
              Open Fans
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-snow/10">
            {data.creators.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="font-medium text-snow">
                    {c.name}
                    {c.verified ? " · ✓" : ""}
                    {c.online ? " · online" : ""}
                  </p>
                  <p className="text-sm text-haze">@{c.handle}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-coral">
                    {c.subscribers.toLocaleString()} · R{c.priceMonthlyZar}/mo
                  </p>
                  <Link
                    href={c.monitorUrl}
                    className="text-xs text-champagne hover:underline"
                  >
                    View
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-snow/10 bg-void-elevated p-5">
          <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
            Safety queue
          </h2>
          <ul className="mt-4 space-y-3">
            {data.reports.map((report) => (
              <li
                key={report.id}
                className="rounded-2xl border border-snow/10 bg-void/50 p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-coral/20 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-coral">
                    {report.type}
                  </span>
                  <span className="text-xs text-haze">{report.at}</span>
                </div>
                <p className="mt-2 text-sm text-snow">
                  {report.from} → {report.against}
                </p>
                <p className="mt-1 text-sm text-haze">{report.context}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-champagne">
                  {report.status}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-snow/10 bg-void-elevated p-5">
          <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
            Members
          </h2>
          <ul className="mt-4 divide-y divide-snow/10">
            {data.members.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-snow">
                    {m.name}
                    {m.verified ? " · verified" : ""}
                  </p>
                  <p className="text-haze">
                    {m.job} · {m.city}
                  </p>
                </div>
                <p className="text-xs text-haze">{m.lastActive}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-snow/10 bg-void-elevated p-5">
          <h2 className="font-[family-name:var(--font-syne)] text-xl font-semibold">
            Activity feed
          </h2>
          <ul className="mt-4 space-y-3">
            {data.events.map((event) => (
              <li
                key={event.id}
                className="flex items-start justify-between gap-3 text-sm"
              >
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.14em] text-champagne">
                    {event.kind}
                  </p>
                  <p className="text-snow/90">{event.label}</p>
                </div>
                <span className="shrink-0 text-xs text-haze">{event.at}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-champagne/30 bg-champagne/10 p-4 text-sm">
            <p className="font-semibold text-champagne">Revenue pulse</p>
            <p className="mt-1 text-haze">
              Plus R{kpis.plusPrice}/mo · {kpis.creatorsOnline} creators online ·{" "}
              {kpis.sparkSkus} Spark SKUs · Fans + Live checkout stub
            </p>
            <Link
              href="/pricing"
              className="mt-3 inline-block text-sm text-snow underline"
            >
              Open pricing
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
