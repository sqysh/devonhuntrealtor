"use server";

import { NOTIFY_ADDRESS, sendEmail } from "@/lib/emails/resend";
import {
  contactConfirmationTemplate,
  contactNotificationTemplate,
} from "@/lib/emails/templates/contact.templates";
import { buildLogMessage } from "@/lib/utils/_log.client.utils";
import {
  getRequestDetails,
  type RequestDetails,
} from "@/lib/utils/_log.server.utils";
import { logError, logInfo, logWarn } from "@/lib/actions/log/createLog";
import { after } from "next/server";
import { checkBotId } from "botid/server";
import {
  checkSubmission,
  describeFlag,
} from "@/lib/utils/contact-submission.utils";

export type CreateContactInput = {
  name?: string;
  email?: string;
  phone?: string;
  contactMethod?: string;
  inquiryType?: string;
  message?: string;
  contactTime?: string;
  /** Honeypot — must be empty. Filled = bot. */
  website?: string;
};

export type CreateContactResult = { ok: true } | { ok: false; error: string };

/**
 * The form's limits only hold in the browser; a script can post anything
 * to a server action. Every field is cut to a string of a sane length,
 * and the two dropdowns only keep their real values, so nothing
 * oversized or invented reaches Devon's inbox or the confirmation email.
 */
const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  contactMethod: 10,
  inquiryType: 10,
  message: 5000,
  contactTime: 200,
  website: 200,
} as const;

const CONTACT_METHODS = ["email", "phone", "text"];
const INQUIRY_TYPES = ["buying", "selling", "renting", "general"];

/** One plain address: no commas, spaces, or angle brackets. */
const SINGLE_EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

function normalizeContact(raw: unknown): CreateContactInput {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  const clean = (key: keyof typeof LIMITS) => {
    const value = source[key];
    if (typeof value !== "string") return undefined;
    return value.trim().slice(0, LIMITS[key]) || undefined;
  };
  const pick = (key: keyof typeof LIMITS, allowed: string[]) => {
    const value = clean(key);
    return value && allowed.includes(value) ? value : undefined;
  };

  return {
    name: clean("name"),
    email: clean("email"),
    phone: clean("phone"),
    contactMethod: pick("contactMethod", CONTACT_METHODS),
    inquiryType: pick("inquiryType", INQUIRY_TYPES),
    message: clean("message"),
    contactTime: clean("contactTime"),
    website: clean("website"),
  };
}

const formatSubmittedAt = (date: Date) =>
  date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/New_York",
  });

/**
 * BotID fails open: if it can't reach a verdict (a local production
 * build, or OIDC turned off in the Vercel project), the message still
 * goes through rather than losing a lead to a detection outage.
 */
async function checkBot(req: RequestDetails) {
  try {
    return await checkBotId();
  } catch (error) {
    logWarn({
      event: "contact.botid.failed",
      message: "BotID check failed; treating the submission as human",
      context: {
        error: error instanceof Error ? error.message : String(error),
      },
      actor: "system",
      request: req,
    });
    return null;
  }
}

/**
 * Nothing is stored: the email to Devon is the record. It's sent before
 * responding so a failed send reaches the visitor as an error they can
 * act on, rather than a confirmation for a message nobody received.
 */
export async function createContact(
  raw: CreateContactInput,
): Promise<CreateContactResult> {
  const req = await getRequestDetails();
  const input = normalizeContact(raw);
  // Only a single valid address gets replies or a confirmation email.
  const replyEmail =
    input.email && SINGLE_EMAIL.test(input.email) ? input.email : undefined;

  try {
    const verdict = checkSubmission(input);

    // The honeypot is the only check trusted to discard outright — a
    // filled hidden field has no innocent explanation. Every other
    // verdict still reaches Devon, marked as possible spam, so a
    // misfiring heuristic costs a glance rather than a lead.
    if (verdict.spam && verdict.reason === "honeypot") {
      logWarn({
        event: "contact.honeypot",
        message: "Discarded a submission with the honeypot field filled",
        context: { email: input.email },
        actor: input.email ?? "anonymous",
        request: req,
      });
      return { ok: true };
    }

    // Vercel BotID gets the same treatment as the heuristics. Always
    // human in local development.
    const botId = verdict.spam ? null : await checkBot(req);

    const flagReason = verdict.spam
      ? verdict.reason
      : botId?.isBot
        ? "botid"
        : null;
    const flagged = flagReason ? describeFlag(flagReason) : null;
    const name = input.name?.trim() || "Unknown";

    const notification = await sendEmail({
      to: NOTIFY_ADDRESS,
      replyTo: replyEmail,
      subject: `${flagged ? "Possible spam: " : ""}New enquiry — ${name}${
        input.inquiryType ? ` (${input.inquiryType})` : ""
      }`,
      html: contactNotificationTemplate({
        flagged,
        name: input.name,
        email: input.email,
        phone: input.phone,
        contactMethod: input.contactMethod,
        inquiryType: input.inquiryType,
        message: input.message,
        contactTime: input.contactTime,
        submittedAt: formatSubmittedAt(new Date()),
        device: req.device,
        browser: req.browser,
        os: req.os,
        geoCity: req.geoCity,
        geoRegion: req.geoRegion,
      }),
    });

    if (!notification.ok) {
      // The whole submission goes in the log so it can still be recovered.
      logError({
        event: "contact.notification.failed",
        message: `Notification email failed: ${notification.error}`,
        context: { ...input, website: undefined },
        actor: input.email ?? "anonymous",
        request: req,
      });
      return {
        ok: false,
        error: `Your message couldn't be sent. Please email ${NOTIFY_ADDRESS} directly.`,
      };
    }

    logInfo({
      event: flagged ? "contact.flagged" : "contact.created",
      message: buildLogMessage(
        flagged
          ? `submitted contact form (flagged: ${flagReason})`
          : "submitted contact form",
        input.email ?? "anonymous",
        req,
      ),
      context: {
        flagReason,
        inquiryType: input.inquiryType,
        contactMethod: input.contactMethod,
      },
      actor: input.email ?? "anonymous",
      request: req,
    });

    // Confirm only to real-looking submissions, so a flagged address
    // (often someone else's, or a text gateway) isn't mailed. This runs
    // after the response; the visitor doesn't need to wait on it.
    const email = replyEmail;
    if (email && !flagged) {
      after(async () => {
        const confirmation = await sendEmail({
          to: email,
          subject: "Thanks for reaching out",
          html: contactConfirmationTemplate({
            name: input.name,
            inquiryType: input.inquiryType,
            contactMethod: input.contactMethod,
          }),
        });

        if (!confirmation.ok) {
          logWarn({
            event: "contact.confirmation.failed",
            message: `Confirmation email not sent: ${confirmation.error}`,
            context: { email },
            actor: "system",
          });
        }
      });
    }

    return { ok: true };
  } catch (error) {
    logError({
      event: "contact.error",
      message: "createContact threw",
      context: {
        error: error instanceof Error ? error.message : String(error),
        email: input.email,
      },
      actor: input.email ?? "anonymous",
      request: req,
    });

    return { ok: false, error: "Unable to process request." };
  }
}
