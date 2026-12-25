import { Profile } from "../data/profiles";

export type AiInsight = {
  matchScore: number;
  headline: string;
  reasons: string[];
  icebreakers: string[];
  coachTip: string;
};

const sharedInterests = (a: string[], b: string[]) =>
  a.filter((item) =>
    b.some((other) => other.toLowerCase() === item.toLowerCase()),
  );

/** On-device Halo AI — matching, icebreakers, and coach tips (no API key needed). */
export function generateAiInsight(
  profile: Profile,
  you: { interests: string[]; city?: string } = {
    interests: ["Music", "Travel", "Coffee", "Art"],
    city: "Johannesburg",
  },
): AiInsight {
  const overlap = sharedInterests(you.interests, profile.interests);
  const sameCity =
    you.city &&
    profile.city.toLowerCase().includes(you.city.toLowerCase().slice(0, 4));

  let score = 62 + overlap.length * 9 + (sameCity ? 8 : 0);
  score = Math.min(96, score + (profile.vibe.length % 7));

  const reasons = [
    overlap.length
      ? `Shared interests: ${overlap.join(", ")}`
      : `Complementary vibe — your energy pairs with “${profile.vibe}”`,
    sameCity
      ? `Same city energy — easier first dates in ${profile.city}`
      : `Fresh geography — ${profile.city} expands your circle`,
    `Bio signal: ${profile.bio.split(".")[0]}.`,
  ];

  const icebreakers = [
    overlap[0]
      ? `Hey ${profile.name} — fellow ${overlap[0].toLowerCase()} fan. What’s your latest obsession?`
      : `Hey ${profile.name} — your profile feels like ${profile.vibe.toLowerCase()}. What should I know first?`,
    `If we had 2 hours in ${profile.city}, where are we going first?`,
    `Quick one: coffee date or sunset walk — what’s your move?`,
  ];

  const coachTip =
    score >= 80
      ? "High compatibility. Open with a specific detail from their bio — skip generic hellos."
      : score >= 70
        ? "Solid match. Ask one curious question, then mirror their energy."
        : "Playful opener works best. Keep it light and invite a choice.";

  return {
    matchScore: score,
    headline:
      score >= 80
        ? "Strong Halo AI match"
        : score >= 70
          ? "Promising connection"
          : "Worth a conversation",
    reasons,
    icebreakers,
    coachTip,
  };
}

export function generateProfileCoach(name: string) {
  return [
    `${name}, lead with one vivid photo and a short bio that shows lifestyle.`,
    "Add 3 specific interests — Halo AI uses them for better match scoring.",
    "Mention a first-date idea. Profiles with invitations get more replies.",
  ];
}
