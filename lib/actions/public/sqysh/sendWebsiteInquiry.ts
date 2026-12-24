"use server";

import { checkBotId } from "botid/server";
import { sendEmail } from "@/lib/emails/resend";
import { getRequestDetails } from "@/lib/utils/_log.server.utils";
import { logInfo, logWarn } from "@/lib/actions/log/createLog";

export type WebsiteInquiryResult = { ok: true } | { ok: false; error: string };

const TO = "greg@sqysh.com";
const LIMITS = { message: 3000, email: 254 };
/** Under this, nobody actually typed it. */
const MIN_WRITING_MS = 3000;
const SINGLE_EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

/**
 * Held in memory, so each server instance keeps its own count. It still
 * stops one visitor flooding the inbox. Copied from zosiavanmeter.
 */
const WINDOW_MS = 15 * 60_000;
const PER_VISITOR = 3;
const PER_WINDOW = 40;
const visits = new Map<string, number[]>();
let all: number[] = [];

function limited(visitor: string, now: number) {
  all = all.filter((at) => now - at < WINDOW_MS);
  const recent = (visits.get(visitor) ?? []).filter(
    (at) => now - at < WINDOW_MS,
  );
  const blocked = recent.length >= PER_VISITOR || all.length >= PER_WINDOW;
  if (!blocked) {
    recent.push(now);
    all.push(now);
  }
  visits.set(visitor, recent);
  return blocked;
}

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * A website inquiry (a new site or a refresh) from Sqysh's menu, emailed
 * to Greg at the studio. The email is required, so Greg can answer. Bots
 * (the hidden field, an instant submit, or a BotID verdict) are told it
 * worked and nothing is sent.
 */
export async function sendWebsiteInquiry(raw: {
  message?: unknown;
  email?: unknown;
  website?: unknown;
  openedAt?: unknown;
}): Promise<WebsiteInquiryResult> {
  const text = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";
  const message = text(raw.message, LIMITS.message);
  const email = text(raw.email, LIMITS.email).toLowerCase();

  if (!message) return { ok: false, error: "Write a message first" };
  if (!email)
    return { ok: false, error: "Add your email so I can get back to you" };
  if (!SINGLE_EMAIL.test(email))
    return { ok: false, error: "Please enter a valid email address" };

  const now = Date.now();
  const openedAt = typeof raw.openedAt === "number" ? raw.openedAt : now;
  if (raw.website || now - openedAt < MIN_WRITING_MS) return { ok: true };

  const req = await getRequestDetails();
  try {
    if ((await checkBotId()).isBot) return { ok: true };
  } catch {
    // Fails open, like the contact form: a detection outage shouldn't
    // lose a real request.
  }
  if (limited(req.ip ?? "unknown", now))
    return {
      ok: false,
      error: "You’ve sent a few already. Please try again in a little while.",
    };

  const sent = await sendEmail({
    to: TO,
    replyTo: email,
    subject: "Website inquiry from thedevonhunt.com",
    html: `<p style="font-family: sans-serif; font-size: 15px; line-height: 1.6;">${esc(message).replace(/\r?\n/g, "<br />")}</p>
<p style="font-family: sans-serif; font-size: 13px; color: #555;">From: ${esc(email)}<br />Sent from Sqysh's menu on thedevonhunt.com</p>`,
  });

  if (!sent.ok) {
    logWarn({
      event: "sqysh.website.failed",
      message: `Website inquiry email failed: ${sent.error}`,
      actor: email || "anonymous",
      request: req,
    });
    return { ok: false, error: "That didn’t send. Please try again." };
  }

  logInfo({
    event: "sqysh.website.sent",
    message: "Website inquiry sent from Sqysh's menu",
    actor: email || "anonymous",
    request: req,
  });
  return { ok: true };
}
