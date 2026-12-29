import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/schemas";

export async function POST(request: Request) {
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
