import { NextResponse } from "next/server";

type Body = {
  name?: string;
  bio?: string;
  interests?: string[];
  vibe?: string;
};

function buildCoach(body: Body) {
  const name = body.name?.trim() || "them";
  const interests = body.interests?.length
    ? body.interests
    : ["music", "food", "weekends"];
  const vibe = body.vibe?.trim() || "warm and curious";
  const bio = body.bio?.trim() || "someone interesting";

  const openers = [
    `Hey ${name} — your take on ${interests[0]} caught me. What’s the story behind that?`,
    `Okay, honest question: best ${interests[1] ?? interests[0]} spot in your city? I’ll bring the good energy.`,
    `Your profile feels ${vibe}. If we had one free evening, where are we going first?`,
  ];

  const why =
    `Halo AI read ${name}'s vibe as ${vibe}. Their bio (“${bio.slice(0, 90)}${
      bio.length > 90 ? "…" : ""
    }”) pairs well with people who lead with curiosity and clear intent.`;

  const nextMoves = [
    "Lead with one specific detail from their profile — not a generic compliment.",
    "Ask a choice question (A or B) so it’s easy to reply.",
    "Suggest a low-pressure plan within 3 messages if the chat is flowing.",
  ];

  return {
    score: 72 + (interests.length % 5) * 4,
    headline: `Strong spark potential with ${name}`,
    why,
    openers,
    nextMoves,
    safetyNote:
      "Keep chats on Halo until you trust them. Never share banking details or one-time codes.",
  };
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Body;

  const coach = buildCoach(body);

  return NextResponse.json({
    provider: process.env.OPENAI_API_KEY ? "openai-ready" : "halo-local-ai",
    coach,
  });
}
