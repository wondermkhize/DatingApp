import { NextResponse } from "next/server";

type Body = {
  name?: string;
  target?: string;
  targetType?: "prompt" | "photo";
  question?: string;
  answer?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Body;
  const name = body.name?.trim() || "them";
  const snippet = (body.answer || body.question || "their profile").slice(0, 80);

  const starters =
    body.targetType === "prompt"
      ? [
          `Ask what led them to write “${snippet.slice(0, 42)}${snippet.length > 42 ? "…" : ""}”.`,
          `Share a short related story of yours, then ask theirs.`,
          `Offer a playful A/B choice tied to that prompt — invite a reply.`,
        ]
      : [
          `Comment on one specific detail in the photo (place, energy, moment).`,
          `Ask where that was taken — then suggest a similar vibe for a first meet.`,
          `Keep it warm and specific. Avoid “hey” or “you’re cute”.`,
        ];

  return NextResponse.json({
    provider: process.env.OPENAI_API_KEY ? "openai-ready" : "halo-local-ai",
    for: name,
    target: body.target || "profile",
    starters,
    note: "Write the message in your voice. Tips only — not scripts.",
  });
}
