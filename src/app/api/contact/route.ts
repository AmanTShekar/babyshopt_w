import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/schemas";

const MAX_BODY_BYTES = 32 * 1024;

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Message payload is too large." },
      { status: 413 },
    );
  }

  try {
    const raw: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Message received in test mode. Connect email or WhatsApp handling before launch.",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not read your message. Please try again." },
      { status: 400 },
    );
  }
}
