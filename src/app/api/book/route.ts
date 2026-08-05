import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

let smtpIpCache: { ip: string; at: number } | null = null;

async function resolveSmtpHost(host: string): Promise<string> {
  const ttl = 10 * 60 * 1000;
  if (smtpIpCache && Date.now() - smtpIpCache.at < ttl) {
    return smtpIpCache.ip;
  }
  try {
    const { resolve4 } = await import("node:dns/promises");
    const addresses = await resolve4(host);
    if (addresses.length) {
      smtpIpCache = { ip: addresses[0], at: Date.now() };
      return addresses[0];
    }
  } catch {}
  return smtpIpCache?.ip ?? host;
}

function isValid(
  body: unknown
): body is { name: string; email: string; type: string; date: string; message: string } {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.type === "string" &&
    b.type.trim().length > 0 &&
    typeof b.message === "string" &&
    b.message.trim().length >= 10
  );
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!isValid(body)) {
    return NextResponse.json({ error: "invalid payload" }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.MAIL_TO;

  if (!host || !user || !pass || !to) {
    return NextResponse.json({ error: "smtp not configured" }, { status: 503 });
  }

  const smtpIp = await resolveSmtpHost(host);

  const transporter = nodemailer.createTransport({
    host: smtpIp,
    port,
    secure: port === 465,
    servername: host,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
  } as nodemailer.TransportOptions);

  try {
    await transporter.sendMail({
      from: user,
      to,
      replyTo: body.email,
      subject: `Booking request · ${body.type}${body.date ? ` · ${body.date}` : ""}`,
      text: [
        `Name: ${body.name}`,
        `Email: ${body.email}`,
        `Date: ${body.date || "n/a"}`,
        "",
        body.message,
      ].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Booking email failed:", err);
    return NextResponse.json({ error: "send failed" }, { status: 500 });
  }
}
