import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  companyWebsite?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers so bots don't retry
  if (payload.companyWebsite && payload.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please add a short note (at least 10 characters)." },
      { status: 400 }
    );
  }

  // Resend integration: uses existing Vercel env vars RESEND_API_KEY and CONTACT_EMAIL
  const resendKey = process.env.RESEND_API_KEY;
  const contactTo =
    process.env.CONTACT_EMAIL ??
    process.env.CONTACT_TO_EMAIL ??
    "rj113909@gmail.com";

  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM_EMAIL ??
          "Portfolio <onboarding@resend.dev>",
        to: [contactTo],
        reply_to: email,
        subject: `ryan-judy.com inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const details = await res.text().catch(() => "");
      console.error("[contact] Resend API error:", res.status, details);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery failed. Please try again or reach out via LinkedIn.",
        },
        { status: 502 }
      );
    }
  } else {
    console.info("[contact] New inquiry received (RESEND_API_KEY not set):", {
      name,
      email,
      messageLength: message.length,
    });
  }

  return NextResponse.json({ ok: true });
}
