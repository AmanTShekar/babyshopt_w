import { NextResponse } from "next/server";
import { findTestOrder } from "@/lib/server-orders";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const url = new URL(request.url);
  const phone = url.searchParams.get("phone") ?? "";

  // Require matching phone so order IDs cannot be guessed to read customer details
  if (!phone.trim()) {
    return NextResponse.json(
      { error: "No matching test order found for those details." },
      { status: 404 },
    );
  }

  const order = findTestOrder(id, phone);
  if (!order) {
    return NextResponse.json(
      { error: "No matching test order found for those details." },
      { status: 404 },
    );
  }

  return NextResponse.json({ order });
}
