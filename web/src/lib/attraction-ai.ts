import { ProfileCard } from "./profiles";

export type AttractionInsight = {
  score: number;
  label: string;
  reasons: string[];
  icebreakers: string[];
};

type You = {
  name: string;
  interests: string[];
  city?: string;
};

export function computeAttraction(you: You, profile: ProfileCard): AttractionInsight {
  const overlap = you.interests.filter((item) =>
    profile.interests.some((other) => other.toLowerCase() === item.toLowerCase()),
  );
  const sameCity = !!you.city && profile.city.toLowerCase().includes(you.city.toLowerCase().slice(0, 4));
  const verifiedBoost = profile.verified ? 6 : 0;
  const promptDepth = Math.min(8, profile.prompts.length * 2);

  let score = 58 + overlap.length * 8 + (sameCity ? 7 : 0) + verifiedBoost + promptDepth;
  score = Math.min(97, score);

  return {
    score,
    label:
      score >= 85
        ? "High chemistry"
        : score >= 72
          ? "Strong pull"
          : "Worth exploring",
    reasons: [
      overlap.length
        ? `Shared interests: ${overlap.join(", ")}`
        : `Fresh interests — complement your circle`,
      sameCity
        ? `Same city — easier first dates in ${profile.city}`
        : `${profile.city} expands your map`,
      profile.verified
        ? "Verified profile — higher trust signal"
        : "Complete prompts — personality is visible",
      `Intent: ${profile.intent}`,
    ],
    icebreakers: [
      `About “${profile.prompts[0].question}” — ${profile.prompts[0].answer.slice(0, 60)}… what sparked that?`,
      `If we had an evening in ${profile.city}, are we doing ${profile.interests[0].toLowerCase()} or ${profile.interests[1]?.toLowerCase() ?? "dinner"}?`,
      `Your job as ${profile.job} — what’s the part people get wrong?`,
    ],
  };
}
