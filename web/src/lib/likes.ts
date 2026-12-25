import { demoProfiles } from "./profiles";

export const likesYou = demoProfiles
  .filter((p) => p.id === "1" || p.id === "4")
  .map((p) => ({
    profile: p,
    likedOn: p.prompts[0],
    comment: `Loved this: “${p.prompts[0].answer.slice(0, 48)}…”`,
    receivedAt: "Today",
  }));
