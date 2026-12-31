import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/schemas";
import { createTestOrder } from "@/lib/server-orders";

const MAX_BODY_BYTES = 32 * 1024;

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload is too large." },
      { status: 413 },
    );
  }

  try {
    const raw: unknown = await request.json();
    const parsed = checkoutSchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const order = createTestOrder(parsed.data);
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not place test order.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
