import { NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/schemas";
import { createTestOrder } from "@/lib/server-orders";

export async function POST(request: Request) {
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
