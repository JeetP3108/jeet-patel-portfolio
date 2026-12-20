import { appendFile } from "node:fs/promises";
import { normalizeContact, validateContact } from "@/lib/contact";
import { sql } from "@/lib/db";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return ip.slice(0, 80);
}

function allow(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

type Submission = {
  name: string;
  email: string;
  organization: string | null;
  message: string;
  receivedAt: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatEastern(iso: string): string {
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso)) + " ET"
  );
}

function buildEmail(submission: Submission) {
  const when = formatEastern(submission.receivedAt);
  const org = submission.organization ?? "—";
  const subjectOrg = submission.organization ? ` (${submission.organization})` : "";
  // Strip CR/LF so user input can never inject extra email headers.
  const subject = `Portfolio contact from ${submission.name}${subjectOrg}`.replace(/[\r\n]+/g, " ");

  const text = [
    "New message from the portfolio contact form",
    "",
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Organization: ${org}`,
    `Received: ${when}`,
    "",
    "Message:",
    submission.message,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top;"><strong>${label}</strong></td><td style="padding:4px 0;">${value}</td></tr>`;
  const html = [
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111;line-height:1.5;">',
    "<h2 style=\"margin:0 0 12px;font-size:18px;\">New message from the portfolio contact form</h2>",
    '<table style="border-collapse:collapse;">',
    row("Name", escapeHtml(submission.name)),
    row("Email", `<a href="mailto:${escapeHtml(submission.email)}">${escapeHtml(submission.email)}</a>`),
    row("Organization", escapeHtml(org)),
    row("Received", escapeHtml(when)),
    "</table>",
    '<p style="margin:16px 0 4px;"><strong>Message</strong></p>',
    `<div style="white-space:pre-wrap;padding:12px;background:#f5f5f5;border-radius:8px;">${escapeHtml(submission.message)}</div>`,
    "</div>",
  ].join("");

  return { subject, text, html };
}

async function sendViaResend(apiKey: string, submission: Submission): Promise<boolean> {
  const { subject, text, html } = buildEmail(submission);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Jeet Patel Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || "jeet2304patel@gmail.com"],
        reply_to: submission.email,
        subject,
        text,
        html,
      }),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("resend delivery failed", response.status, body.slice(0, 1000));
      return false;
    }
    return true;
  } catch (error) {
    console.error("resend request failed", error);
    return false;
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json({ error: "Send the form as JSON." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > 12_000) {
    return Response.json({ error: "Submission is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw) as unknown;
  } catch {
    return Response.json({ error: "Could not read the form." }, { status: 400 });
  }

  const input = normalizeContact(body);
  if (input.website !== "") {
    return Response.json({ ok: true });
  }

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Check the highlighted fields.", errors }, { status: 400 });
  }

  if (!allow(clientKey(request))) {
    return Response.json(
      { error: "Too many messages from this network. Try again in a few minutes." },
      { status: 429 },
    );
  }

  const submission: Submission = {
    name: input.name,
    email: input.email,
    organization: input.organization || null,
    message: input.message,
    receivedAt: new Date().toISOString(),
  };

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const sent = await sendViaResend(resendKey, submission);
    if (!sent) {
      return Response.json(
        { error: "The message could not be sent right now. Try again, or email directly." },
        { status: 502 },
      );
    }
    return Response.json({ ok: true });
  }

  if (process.env.VERCEL === "1") {
    console.log("contact submission", submission);
    try {
      await appendFile("/tmp/contact-submissions.jsonl", `${JSON.stringify(submission)}\n`, "utf8");
    } catch (error) {
      console.error("contact submission could not be written to /tmp", error);
    }
    return Response.json({ ok: true });
  }

  try {
    await sql(
      `insert into contact_submissions (name, email, organization, message)
       values ($1, $2, $3, $4)`,
      [submission.name, submission.email, submission.organization, submission.message],
    );
  } catch {
    return Response.json({ error: "The message could not be saved. Try again." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
