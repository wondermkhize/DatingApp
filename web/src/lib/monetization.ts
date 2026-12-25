export type PlanId = "free" | "plus" | "pro";

export type Plan = {
  id: PlanId;
  name: string;
  priceMonthlyZar: number;
  blurb: string;
  features: string[];
  popular?: boolean;
};

export type SparkPack = {
  id: string;
  sparks: number;
  priceZar: number;
  label: string;
  bonus?: string;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Halo Free",
    priceMonthlyZar: 0,
    blurb: "Start dating with prompts and limited likes.",
    features: [
      "Prompt profiles & Discover",
      "8 likes / day",
      "Video match (limited)",
      "Basic Halo AI tips",
    ],
  },
  {
    id: "plus",
    name: "Halo Plus",
    priceMonthlyZar: 149,
    blurb: "See who likes you and move faster.",
    popular: true,
    features: [
      "See Likes You",
      "Unlimited likes",
      "1 Boost / week",
      "Priority in Discover",
      "Full Halo AI convo starters",
    ],
  },
  {
    id: "pro",
    name: "Halo Pro",
    priceMonthlyZar: 249,
    blurb: "Built for power users and live creators.",
    features: [
      "Everything in Plus",
      "Unlimited video match",
      "Go Live + Sparks payouts*",
      "Halo Fans creator page",
      "Profile spotlight",
      "Verified badge review",
    ],
  },
];

export const sparkPacks: SparkPack[] = [
  { id: "spark-50", sparks: 50, priceZar: 29, label: "Starter" },
  {
    id: "spark-200",
    sparks: 200,
    priceZar: 99,
    label: "Popular",
    bonus: "+20 bonus",
  },
  {
    id: "spark-600",
    sparks: 600,
    priceZar: 249,
    label: "Creator",
    bonus: "+100 bonus",
  },
];

export const revenueStreams = [
  { title: "Subscriptions", body: "Plus & Pro monthly — core dating revenue." },
  {
    title: "Halo Fans",
    body: "OnlyFans-style creator subs, PPV unlocks, and tips — platform fee.",
  },
  { title: "Sparks", body: "Live tips + Fans gifts — high margin, repeat buys." },
  { title: "Boosts", body: "Pay to jump Discover / Live / Fans ranking." },
  {
    title: "Creator cut",
    body: "Hosts & creators earn from Sparks and subs (platform takes a fee).",
  },
];
