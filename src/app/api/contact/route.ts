import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 422 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ error: "Please write a message (max 5000 characters)." }, { status: 422 });
  }
  if (subject.length > 200) {
    return NextResponse.json({ error: "Subject is too long." }, { status: 422 });
  }

  if (!isSupabaseConfigured) {
    // Honest state: the backend is not connected yet, so we cannot store it.
    return NextResponse.json(
      {
        error:
          "The contact form backend is not connected yet. Please email tamimhossain908@gmail.com or message on WhatsApp instead.",
      },
      { status: 503 }
    );
  }

  const supabase = getServerSupabase()!;
  const { error } = await supabase
    .from("contact_messages")
    .insert({ name, email, subject, message });

  if (error) {
    return NextResponse.json(
      { error: "Could not save your message. Please email me directly instead." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Message sent. I usually reply within a day or two.",
  });
}
