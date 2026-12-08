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
  verifyFormToken,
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
  formToken?: string;
};

export type CreateContactResult = { ok: true } | { ok: false; error: string };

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
  input: CreateContactInput,
): Promise<CreateContactResult> {
  const req = await getRequestDetails();

  try {
    const token = verifyFormToken(input.formToken);

    const verdict = checkSubmission({
      ...input,
      elapsedMs: token.valid ? token.elapsedMs : undefined,
    });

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
      replyTo: input.email,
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
        context: { ...input, formToken: undefined, website: undefined },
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
        tokenStatus: token.valid ? "valid" : token.reason,
        elapsedMs: token.valid ? token.elapsedMs : null,
      },
      actor: input.email ?? "anonymous",
      request: req,
    });

    // Confirm only to real-looking submissions, so a flagged address
    // (often someone else's, or a text gateway) isn't mailed. This runs
    // after the response; the visitor doesn't need to wait on it.
    const email = input.email;
    if (email && !flagged) {
      after(async () => {
        const confirmation = await sendEmail({
          to: email,
          subject: "Thanks for reaching out",
          html: contactConfirmationTemplate({
            name: input.name,
            inquiryType: input.inquiryType,
            contactMethod: input.contactMethod,
            message: input.message,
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
