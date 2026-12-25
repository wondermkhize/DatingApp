import { NextResponse } from "next/server";
import { encodeSession, SESSION_COOKIE } from "@/lib/auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
    name?: string;
  } | null;

  const email = body?.email?.trim().toLowerCase();
  const password = body?.password ?? "";

  if (!email || password.length < 6) {
    return NextResponse.json(
      { error: "Email and password (6+ chars) required." },
      { status: 400 },
    );
  }

  const user = {
    id: crypto.randomUUID(),
    name: body?.name?.trim() || email.split("@")[0],
    email,
  };

  const response = NextResponse.json({ user });
  response.cookies.set(SESSION_COOKIE, encodeSession(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });

  return response;
}
