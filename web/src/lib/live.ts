import { demoProfiles } from "./profiles";

export type LiveGender = "girls" | "guys" | "couples";

export type LiveTag =
  | "Featured"
  | "New"
  | "Private"
  | "Couples"
  | "HD"
  | "Mobile"
  | "Chatty"
  | "Music"
  | "VR"
  | "Interactive";

export type LiveRoom = {
  id: string;
  hostId: string;
  title: string;
  viewers: number;
  topic: string;
  live: boolean;
  thumbnail: string;
  frames: string[];
  hostName: string;
  verified: boolean;
  gender: LiveGender;
  age: number;
  tags: LiveTag[];
  goalLabel: string;
  goalCurrent: number;
  goalTarget: number;
  privatePrice: number;
  country: string;
  mode: "public" | "private" | "group";
};

export const liveGenders: { id: LiveGender | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "girls", label: "Girls" },
  { id: "guys", label: "Guys" },
  { id: "couples", label: "Couples" },
];

export const liveFilters = {
  age: ["18-22", "22-30", "30-40", "40+"],
  body: ["Slim", "Athletic", "Curvy"],
  show: ["Public", "Private", "Group", "HD", "VR", "New"],
};

export const liveCategories: Array<LiveTag | "All"> = [
  "All",
  "Featured",
  "New",
  "HD",
  "Private",
  "Couples",
  "VR",
  "Interactive",
  "Chatty",
  "Music",
];

export const tipMenu = [
  { id: "t1", label: "Say hi", sparks: 5 },
  { id: "t2", label: "Voice talk", sparks: 20 },
  { id: "t3", label: "Body move", sparks: 45 },
  { id: "t4", label: "Show more", sparks: 80 },
  { id: "t5", label: "Nude unlock", sparks: 160 },
  { id: "t6", label: "Private nude", sparks: 250 },
];

export const showStages = [
  { id: 0, label: "Voice chat", need: 0 },
  { id: 1, label: "Talking", need: 20 },
  { id: 2, label: "Body", need: 45 },
  { id: 3, label: "Undressing", need: 80 },
  { id: 4, label: "Nude show", need: 160 },
  { id: 5, label: "Private nude", need: 250 },
] as const;

export const hostTalkLines = [
  "Hey — tip Voice talk and I’ll speak to you",
  "Body tips make me move for the room",
  "Nude unlock is on the tip menu — 18+ only",
  "I’m talking live — keep engaging in chat",
  "Want body? Tip Body move",
  "Private nude opens at the top goal",
  "Voice is on — tip if you want a longer reply",
  "Show more, then nude — tip the stages up",
];

export const hostTipReplies: Record<string, string> = {
  "Say hi": "Hi — voice is warm for you",
  "Voice talk": "Speaking to you now — hear that?",
  "Body move": "Moving my body for the room — keep tipping",
  "Show more": "Undressing the show — next tip is nude unlock",
  "Nude unlock": "Nude show unlocked for tippers — body on display",
  "Private nude": "Private nude starting — exclusive for you",
  Knock: "Heard the knock — waitlist for nude private",
  "Private show request": "Private nude requested — locking in",
  Dance: "Body moving — dance for Sparks",
  "Talk to me": "Voice on — talking to you",
  Spotlight: "Spotlight on the body — you’re running this",
};

const extras = [
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c17226555e?auto=format&fit=crop&w=1200&q=80",
];

function sixAngles(base: string[]): string[] {
  const out = [...base];
  while (out.length < 6) {
    out.push(base[out.length % base.length] ?? extras[out.length % extras.length]);
  }
  return out.slice(0, 6);
}

export const liveRooms: LiveRoom[] = [
  {
    id: "room-amina",
    hostId: "1",
    hostName: "Amina",
    title: "Late night vibes · ask me anything",
    viewers: 1284,
    topic: "Public show",
    live: true,
    thumbnail: demoProfiles[0].photo,
    frames: sixAngles(demoProfiles[0].photos),
    verified: true,
    gender: "girls",
    age: 28,
    tags: ["Featured", "HD", "Chatty", "Interactive"],
    goalLabel: "Goal: private show unlock",
    goalCurrent: 420,
    goalTarget: 800,
    privatePrice: 120,
    country: "ZA",
    mode: "public",
  },
  {
    id: "room-theo",
    hostId: "2",
    hostName: "Theo",
    title: "Gym pump · requests open",
    viewers: 862,
    topic: "Interactive",
    live: true,
    thumbnail: demoProfiles[1].photo,
    frames: sixAngles(demoProfiles[1].photos),
    verified: true,
    gender: "guys",
    age: 31,
    tags: ["Featured", "Mobile", "Interactive"],
    goalLabel: "Goal: tip menu special",
    goalCurrent: 190,
    goalTarget: 500,
    privatePrice: 90,
    country: "ZA",
    mode: "public",
  },
  {
    id: "room-lerato",
    hostId: "3",
    hostName: "Lerato",
    title: "Soft talk · private available",
    viewers: 543,
    topic: "Private ready",
    live: true,
    thumbnail: demoProfiles[2].photo,
    frames: sixAngles(demoProfiles[2].photos),
    verified: false,
    gender: "girls",
    age: 26,
    tags: ["New", "Private", "Music"],
    goalLabel: "Goal: song request",
    goalCurrent: 80,
    goalTarget: 200,
    privatePrice: 75,
    country: "ZA",
    mode: "public",
  },
  {
    id: "room-noah",
    hostId: "4",
    hostName: "Noah",
    title: "After dark hang · tip to join group",
    viewers: 2101,
    topic: "Group show",
    live: true,
    thumbnail: demoProfiles[3].photo,
    frames: sixAngles(demoProfiles[3].photos),
    verified: true,
    gender: "couples",
    age: 29,
    tags: ["Featured", "HD", "Couples", "VR"],
    goalLabel: "Goal: group unlock",
    goalCurrent: 1100,
    goalTarget: 1500,
    privatePrice: 200,
    country: "ZA",
    mode: "group",
  },
  {
    id: "room-nina",
    hostId: "5",
    hostName: "Nina",
    title: "New face · say hi",
    viewers: 312,
    topic: "New model",
    live: true,
    thumbnail: extras[0],
    frames: sixAngles(extras.slice(0, 3)),
    verified: true,
    gender: "girls",
    age: 23,
    tags: ["New", "HD", "Chatty"],
    goalLabel: "Goal: first private",
    goalCurrent: 40,
    goalTarget: 150,
    privatePrice: 60,
    country: "NA",
    mode: "public",
  },
  {
    id: "room-kai",
    hostId: "6",
    hostName: "Kai",
    title: "In private · knock for next",
    viewers: 88,
    topic: "In private",
    live: true,
    thumbnail: extras[3],
    frames: sixAngles(extras.slice(3, 6)),
    verified: true,
    gender: "guys",
    age: 27,
    tags: ["Private", "Mobile"],
    goalLabel: "Goal: back to public",
    goalCurrent: 0,
    goalTarget: 100,
    privatePrice: 110,
    country: "ZA",
    mode: "private",
  },
  {
    id: "room-maya",
    hostId: "7",
    hostName: "Maya",
    title: "DJ set · tip for track ID",
    viewers: 1540,
    topic: "Music show",
    live: true,
    thumbnail: extras[6],
    frames: sixAngles([extras[6], extras[0], extras[1]]),
    verified: true,
    gender: "girls",
    age: 25,
    tags: ["Featured", "Music", "HD", "Interactive"],
    goalLabel: "Goal: encore set",
    goalCurrent: 620,
    goalTarget: 1000,
    privatePrice: 140,
    country: "ZA",
    mode: "public",
  },
  {
    id: "room-zara",
    hostId: "8",
    hostName: "Zara",
    title: "Fashion try-on · vote next look",
    viewers: 704,
    topic: "Interactive",
    live: true,
    thumbnail: extras[7],
    frames: sixAngles([extras[7], extras[0], extras[2]]),
    verified: false,
    gender: "girls",
    age: 24,
    tags: ["New", "HD", "Chatty"],
    goalLabel: "Goal: custom fit",
    goalCurrent: 95,
    goalTarget: 300,
    privatePrice: 85,
    country: "ZA",
    mode: "public",
  },
  {
    id: "room-omar",
    hostId: "9",
    hostName: "Omar",
    title: "Travel night · map requests",
    viewers: 421,
    topic: "Public",
    live: true,
    thumbnail: extras[4],
    frames: sixAngles([extras[4], extras[5], extras[3]]),
    verified: true,
    gender: "guys",
    age: 32,
    tags: ["Featured", "Mobile", "Chatty"],
    goalLabel: "Goal: next destination",
    goalCurrent: 210,
    goalTarget: 400,
    privatePrice: 95,
    country: "ZA",
    mode: "public",
  },
  {
    id: "room-duo",
    hostId: "10",
    hostName: "Lex & Rio",
    title: "Couple show · tip goals live",
    viewers: 1890,
    topic: "Couples",
    live: true,
    thumbnail: extras[1],
    frames: sixAngles([extras[1], extras[7], extras[0]]),
    verified: true,
    gender: "couples",
    age: 28,
    tags: ["Couples", "HD", "Featured", "Interactive"],
    goalLabel: "Goal: spy unlock",
    goalCurrent: 880,
    goalTarget: 1200,
    privatePrice: 220,
    country: "ZA",
    mode: "group",
  },
  {
    id: "room-vr",
    hostId: "11",
    hostName: "Sora",
    title: "VR room · immersive angle",
    viewers: 266,
    topic: "VR",
    live: true,
    thumbnail: extras[2],
    frames: sixAngles([extras[2], extras[6], extras[1]]),
    verified: true,
    gender: "girls",
    age: 29,
    tags: ["VR", "HD", "New"],
    goalLabel: "Goal: VR private",
    goalCurrent: 55,
    goalTarget: 250,
    privatePrice: 160,
    country: "NA",
    mode: "public",
  },
  {
    id: "room-jay",
    hostId: "12",
    hostName: "Jay",
    title: "Chatty hang · requests open",
    viewers: 198,
    topic: "Chat",
    live: true,
    thumbnail: extras[5],
    frames: sixAngles([extras[5], extras[4], extras[3]]),
    verified: false,
    gender: "guys",
    age: 30,
    tags: ["Chatty", "New", "Mobile"],
    goalLabel: "Goal: tip special",
    goalCurrent: 30,
    goalTarget: 180,
    privatePrice: 70,
    country: "ZA",
    mode: "public",
  },
];
