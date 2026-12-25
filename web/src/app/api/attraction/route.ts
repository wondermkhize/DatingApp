import { NextResponse } from "next/server";
import { computeAttraction } from "@/lib/attraction-ai";
import { demoProfiles } from "@/lib/profiles";
import { getSession } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    profileId?: string;
    interests?: string[];
    city?: string;
  } | null;

  const profile = demoProfiles.find((p) => p.id === body?.profileId);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  const session = await getSession();
  const insight = computeAttraction(
    {
      name: session?.name ?? "You",
      interests: body?.interests ?? ["Music", "Travel", "Food", "Outdoors"],
      city: body?.city ?? "Johannesburg",
    },
    profile,
  );

  return NextResponse.json({
    profileId: profile.id,
    attraction: insight,
    partner: "Diligent Dev.",
  });
}

export async function GET() {
  const session = await getSession();
  const you = {
    name: session?.name ?? "You",
    interests: ["Music", "Travel", "Food", "Outdoors"],
    city: "Johannesburg",
  };

  const ranked = demoProfiles
    .map((profile) => ({
      profile,
      attraction: computeAttraction(you, profile),
    }))
    .sort((a, b) => b.attraction.score - a.attraction.score);

  return NextResponse.json({ ranked, partner: "Diligent Dev." });
}
