import { creators, creatorStats } from "./creators";
import { liveRooms } from "./live";
import { demoProfiles } from "./profiles";
import { plans, sparkPacks } from "./monetization";
import { BRAND } from "./brand";

export type SafetyReport = {
  id: string;
  type: "harassment" | "spam" | "fake" | "live";
  from: string;
  against: string;
  context: string;
  status: "open" | "reviewing" | "closed";
  at: string;
};

export type MonitorEvent = {
  id: string;
  kind:
    | "join"
    | "like"
    | "spark"
    | "report"
    | "checkout"
    | "match"
    | "fans";
  label: string;
  at: string;
};

const reports: SafetyReport[] = [
  {
    id: "r1",
    type: "live",
    from: "Sam",
    against: "Unknown host",
    context: "Inappropriate language in live chat",
    status: "open",
    at: "2m ago",
  },
  {
    id: "r2",
    type: "harassment",
    from: "Amina",
    against: "Guest user",
    context: "Repeated messages after skip on video match",
    status: "reviewing",
    at: "18m ago",
  },
  {
    id: "r3",
    type: "fake",
    from: "Theo",
    against: "Profile #ghost",
    context: "Photos look AI-generated",
    status: "open",
    at: "1h ago",
  },
];

export function getMonitorSnapshot() {
  const liveViewers = liveRooms.reduce((sum, r) => sum + r.viewers, 0);
  const verified = demoProfiles.filter((p) => p.verified).length;
  const openReports = reports.filter((r) => r.status !== "closed").length;
  const fans = creatorStats();

  const events: MonitorEvent[] = [
    {
      id: "e1",
      kind: "fans",
      label: "New Halo Fans sub — @liora",
      at: "Just now",
    },
    {
      id: "e2",
      kind: "spark",
      label: "Spark tip in Live + PPV unlock on Fans",
      at: "Just now",
    },
    {
      id: "e3",
      kind: "match",
      label: "Video match connected — verified pair",
      at: "1m ago",
    },
    {
      id: "e4",
      kind: "like",
      label: "Prompt like + note on Amina profile",
      at: "3m ago",
    },
    {
      id: "e5",
      kind: "checkout",
      label: "Halo Plus checkout started (demo)",
      at: "9m ago",
    },
    {
      id: "e6",
      kind: "report",
      label: "New safety report — live chat",
      at: "2m ago",
    },
    {
      id: "e7",
      kind: "join",
      label: "New member registered",
      at: "22m ago",
    },
  ];

  return {
    brand: BRAND.name,
    partner: BRAND.partner,
    owner: BRAND.owner.name,
    generatedAt: new Date().toISOString(),
    kpis: {
      liveRooms: liveRooms.filter((r) => r.live).length,
      liveViewers,
      members: demoProfiles.length,
      verified,
      openReports,
      plusPrice: plans.find((p) => p.id === "plus")?.priceMonthlyZar ?? 149,
      sparkSkus: sparkPacks.length,
      creators: fans.creators,
      creatorsOnline: fans.online,
      fansSubscribers: fans.subscribers,
    },
    rooms: liveRooms.map((r) => ({
      id: r.id,
      hostName: r.hostName,
      title: r.title,
      viewers: r.viewers,
      verified: r.verified,
      live: r.live,
      mode: r.mode,
      privatePrice: r.privatePrice,
      monitorUrl: `/live/${r.id}`,
    })),
    creators: creators.map((c) => ({
      id: c.id,
      name: c.name,
      handle: c.handle,
      subscribers: c.subscribers,
      priceMonthlyZar: c.priceMonthlyZar,
      online: c.online,
      verified: c.verified,
      monitorUrl: `/creators/${c.id}`,
    })),
    members: demoProfiles.map((p) => ({
      id: p.id,
      name: p.name,
      city: p.city,
      job: p.job,
      verified: p.verified,
      intent: p.intent,
      lastActive: p.lastActive,
    })),
    reports,
    events,
  };
}

export type MonitorSnapshot = ReturnType<typeof getMonitorSnapshot>;
