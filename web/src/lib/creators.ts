export type CreatorTag =
  | "Featured"
  | "New"
  | "Live show"
  | "Fitness"
  | "Lifestyle"
  | "Music"
  | "Fashion"
  | "Travel";

export type PostAccess = "free" | "subscribers" | "ppv";

export type CreatorPost = {
  id: string;
  caption: string;
  media: string;
  access: PostAccess;
  ppvSparks?: number;
  likes: number;
  postedAt: string;
  moving?: boolean;
};

export type Creator = {
  id: string;
  name: string;
  handle: string;
  age: number;
  city: string;
  bio: string;
  avatar: string;
  cover: string;
  frames: string[];
  verified: boolean;
  tags: CreatorTag[];
  subscribers: number;
  priceMonthlyZar: number;
  privateShowSparks: number;
  showViewers: number;
  tipMenu: { id: string; label: string; sparks: number }[];
  posts: CreatorPost[];
  online: boolean;
  performing: boolean;
};

export const creatorCategories: Array<CreatorTag | "All"> = [
  "All",
  "Live show",
  "Featured",
  "New",
  "Fitness",
  "Lifestyle",
  "Fashion",
  "Music",
  "Travel",
];

export const creators: Creator[] = [
  {
    id: "c1",
    name: "Liora",
    handle: "liora",
    age: 26,
    city: "Cape Town",
    bio: "Live shows, exclusive drops, and fan tips. Subscribe for the full set.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c17226555e?auto=format&fit=crop&w=800&q=80",
    cover:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80",
    frames: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1600&q=80",
    ],
    verified: true,
    tags: ["Featured", "Live show", "Fashion"],
    subscribers: 4820,
    priceMonthlyZar: 89,
    privateShowSparks: 180,
    showViewers: 312,
    tipMenu: [
      { id: "tip1", label: "Voice talk", sparks: 20 },
      { id: "tip2", label: "Body move", sparks: 45 },
      { id: "tip3", label: "Nude unlock", sparks: 160 },
      { id: "tip4", label: "Private nude", sparks: 250 },
    ],
    online: true,
    performing: true,
    posts: [
      {
        id: "p1",
        caption: "Free preview — tonight’s live warm-up.",
        media:
          "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80",
        access: "free",
        likes: 892,
        postedAt: "2h ago",
        moving: true,
      },
      {
        id: "p2",
        caption: "Subscriber exclusive — full show replay.",
        media:
          "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
        access: "subscribers",
        likes: 2104,
        postedAt: "1d ago",
        moving: true,
      },
      {
        id: "p3",
        caption: "PPV drop — private cut. Unlock once.",
        media:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
        access: "ppv",
        ppvSparks: 75,
        likes: 640,
        postedAt: "3d ago",
        moving: true,
      },
    ],
  },
  {
    id: "c2",
    name: "Kai",
    handle: "kai.moves",
    age: 29,
    city: "Johannesburg",
    bio: "Dance freestyles, late-night studio, paid collabs. Fans get first access.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    cover:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80",
    frames: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
    ],
    verified: true,
    tags: ["Featured", "Live show", "Music"],
    subscribers: 3102,
    priceMonthlyZar: 69,
    privateShowSparks: 200,
    showViewers: 248,
    tipMenu: [
      { id: "tip1", label: "Clap", sparks: 5 },
      { id: "tip2", label: "Encore", sparks: 50 },
      { id: "tip3", label: "Private request", sparks: 200 },
    ],
    online: true,
    performing: true,
    posts: [
      {
        id: "p1",
        caption: "Public teaser from last night's set.",
        media:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
        access: "free",
        likes: 1201,
        postedAt: "5h ago",
        moving: true,
      },
      {
        id: "p2",
        caption: "Subs only — full freestyle + breakdown.",
        media:
          "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
        access: "subscribers",
        likes: 988,
        postedAt: "2d ago",
        moving: true,
      },
      {
        id: "p3",
        caption: "PPV — one-take studio cut.",
        media:
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
        access: "ppv",
        ppvSparks: 90,
        likes: 412,
        postedAt: "4d ago",
        moving: true,
      },
    ],
  },
  {
    id: "c3",
    name: "Naledi",
    handle: "naledi.fit",
    age: 27,
    city: "Durban",
    bio: "Training plans, meal diaries, and exclusive Q&As for subscribers.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    cover:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80",
    frames: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1600&q=80",
    ],
    verified: true,
    tags: ["Fitness", "Lifestyle", "New"],
    subscribers: 1980,
    priceMonthlyZar: 59,
    privateShowSparks: 150,
    showViewers: 88,
    tipMenu: [
      { id: "tip1", label: "Motivate", sparks: 15 },
      { id: "tip2", label: "Protein", sparks: 35 },
      { id: "tip3", label: "Coach hour", sparks: 250 },
    ],
    online: false,
    performing: false,
    posts: [
      {
        id: "p1",
        caption: "Free form tip of the day.",
        media:
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
        access: "free",
        likes: 540,
        postedAt: "8h ago",
        moving: true,
      },
      {
        id: "p2",
        caption: "Subscriber meal plan + shopping list.",
        media:
          "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
        access: "subscribers",
        likes: 772,
        postedAt: "1d ago",
      },
      {
        id: "p3",
        caption: "PPV — 40-min full-body live replay.",
        media:
          "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1200&q=80",
        access: "ppv",
        ppvSparks: 60,
        likes: 301,
        postedAt: "5d ago",
        moving: true,
      },
    ],
  },
  {
    id: "c4",
    name: "Zara",
    handle: "zara.looks",
    age: 24,
    city: "Pretoria",
    bio: "Fashion hauls, GRWM, and locked lookbooks. Tip for custom fits.",
    avatar:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    cover:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
    frames: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
    ],
    verified: false,
    tags: ["Fashion", "Live show", "New"],
    subscribers: 940,
    priceMonthlyZar: 49,
    privateShowSparks: 120,
    showViewers: 156,
    tipMenu: [
      { id: "tip1", label: "Cute", sparks: 10 },
      { id: "tip2", label: "Slay", sparks: 45 },
      { id: "tip3", label: "Custom fit", sparks: 180 },
    ],
    online: true,
    performing: true,
    posts: [
      {
        id: "p1",
        caption: "Public — today’s runway mood.",
        media:
          "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80",
        access: "free",
        likes: 388,
        postedAt: "3h ago",
        moving: true,
      },
      {
        id: "p2",
        caption: "Subs — full lookbook + links.",
        media:
          "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=80",
        access: "subscribers",
        likes: 655,
        postedAt: "2d ago",
        moving: true,
      },
      {
        id: "p3",
        caption: "PPV — behind the shoot.",
        media:
          "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
        access: "ppv",
        ppvSparks: 55,
        likes: 210,
        postedAt: "6d ago",
        moving: true,
      },
    ],
  },
  {
    id: "c5",
    name: "Omar",
    handle: "omar.frames",
    age: 32,
    city: "Cape Town",
    bio: "Travel stills, drone cuts, and subscriber map packs.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    cover:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
    frames: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80",
    ],
    verified: true,
    tags: ["Travel", "Featured", "Lifestyle"],
    subscribers: 2560,
    priceMonthlyZar: 79,
    privateShowSparks: 160,
    showViewers: 42,
    tipMenu: [
      { id: "tip1", label: "Nice shot", sparks: 10 },
      { id: "tip2", label: "Print fund", sparks: 80 },
      { id: "tip3", label: "Location pack", sparks: 150 },
    ],
    online: false,
    performing: false,
    posts: [
      {
        id: "p1",
        caption: "Free — Chapman’s Peak golden hour.",
        media:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
        access: "free",
        likes: 1102,
        postedAt: "12h ago",
      },
      {
        id: "p2",
        caption: "Subs — raw drone reel + LUTs.",
        media:
          "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
        access: "subscribers",
        likes: 840,
        postedAt: "3d ago",
        moving: true,
      },
      {
        id: "p3",
        caption: "PPV — full Namibia cut.",
        media:
          "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
        access: "ppv",
        ppvSparks: 110,
        likes: 520,
        postedAt: "1w ago",
        moving: true,
      },
    ],
  },
  {
    id: "c6",
    name: "Maya",
    handle: "maya.nights",
    age: 25,
    city: "Johannesburg",
    bio: "DJ warmups, playlist drops, exclusive after-hours for fans.",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
    cover:
      "https://images.unsplash.com/photo-1571266028247-e5f85db8c8b0?auto=format&fit=crop&w=1600&q=80",
    frames: [
      "https://images.unsplash.com/photo-1571266028247-e5f85db8c8b0?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1600&q=80",
    ],
    verified: true,
    tags: ["Music", "Live show", "Featured"],
    subscribers: 5210,
    priceMonthlyZar: 99,
    privateShowSparks: 250,
    showViewers: 540,
    tipMenu: [
      { id: "tip1", label: "Track ID", sparks: 20 },
      { id: "tip2", label: "Bottle", sparks: 100 },
      { id: "tip3", label: "Guest mix", sparks: 300 },
    ],
    online: true,
    performing: true,
    posts: [
      {
        id: "p1",
        caption: "Free warmup clip.",
        media:
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80",
        access: "free",
        likes: 1890,
        postedAt: "1h ago",
        moving: true,
      },
      {
        id: "p2",
        caption: "Subs — full set + tracklist.",
        media:
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
        access: "subscribers",
        likes: 2401,
        postedAt: "2d ago",
        moving: true,
      },
      {
        id: "p3",
        caption: "PPV — unreleased VIP mix.",
        media:
          "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=1200&q=80",
        access: "ppv",
        ppvSparks: 140,
        likes: 901,
        postedAt: "5d ago",
        moving: true,
      },
    ],
  },
];

export function getCreator(id: string) {
  return creators.find((c) => c.id === id || c.handle === id) ?? null;
}

export function creatorStats() {
  return {
    creators: creators.length,
    online: creators.filter((c) => c.online).length,
    performing: creators.filter((c) => c.performing).length,
    subscribers: creators.reduce((s, c) => s + c.subscribers, 0),
    avgPrice: Math.round(
      creators.reduce((s, c) => s + c.priceMonthlyZar, 0) / creators.length,
    ),
  };
}
