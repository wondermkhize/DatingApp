import { creators } from "./creators";

export type TubeClip = {
  id: string;
  title: string;
  thumb: string;
  creatorId: string;
  creatorName: string;
  handle: string;
  duration: string;
  views: number;
  access: "free" | "subscribers" | "ppv";
  ppvSparks?: number;
  tags: string[];
  moving: boolean;
};

export const tubeCategories = [
  "All",
  "Trending",
  "Live replay",
  "PPV",
  "Free",
  "Fitness",
  "Fashion",
  "Music",
  "Travel",
] as const;

export const tubeClips: TubeClip[] = creators.flatMap((c) =>
  c.posts.map((p, i) => ({
    id: `${c.id}-${p.id}`,
    title: p.caption,
    thumb: p.media,
    creatorId: c.id,
    creatorName: c.name,
    handle: c.handle,
    duration: ["4:12", "8:40", "12:05", "2:55", "15:20", "6:33"][
      (c.subscribers + i) % 6
    ],
    views: p.likes * 14 + c.subscribers,
    access: p.access,
    ppvSparks: p.ppvSparks,
    tags: c.tags.map(String),
    moving: p.moving ?? true,
  })),
);

export function filterTube(
  clips: TubeClip[],
  cat: (typeof tubeCategories)[number],
  q: string,
) {
  let list = clips;
  const query = q.trim().toLowerCase();
  if (query) {
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.creatorName.toLowerCase().includes(query) ||
        c.handle.toLowerCase().includes(query) ||
        c.tags.some((t) => t.toLowerCase().includes(query)),
    );
  }
  if (cat === "All") return list;
  if (cat === "Trending") return [...list].sort((a, b) => b.views - a.views);
  if (cat === "PPV") return list.filter((c) => c.access === "ppv");
  if (cat === "Free") return list.filter((c) => c.access === "free");
  if (cat === "Live replay") return list.filter((c) => c.moving);
  return list.filter((c) =>
    c.tags.some((t) => t.toLowerCase() === cat.toLowerCase()),
  );
}
