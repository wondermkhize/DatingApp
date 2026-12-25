import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    productId?: string;
    kind?: "plan" | "sparks";
  } | null;

  if (!body?.productId || !body.kind) {
    return NextResponse.json(
      { error: "productId and kind required" },
      { status: 400 },
    );
  }

  if (process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({
      ok: true,
      mode: "stripe-ready",
      message:
        "Stripe key detected — wire createCheckoutSession next for production.",
      productId: body.productId,
    });
  }

  return NextResponse.json({
    ok: true,
    mode: "demo",
    message: "Demo checkout recorded. Add STRIPE_SECRET_KEY for live payments.",
    productId: body.productId,
    kind: body.kind,
    next: "Deploy to Vercel → add Stripe → replace this stub.",
  });
}
