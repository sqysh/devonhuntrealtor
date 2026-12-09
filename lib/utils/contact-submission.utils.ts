import "server-only";

/**
 * Heuristics tuned against the submissions actually coming through:
 * random-case gibberish in every text field, an email-to-SMS gateway
 * address, and a phone number with the wrong digit count.
 *
 * Every check returns a reason string. Only the honeypot discards a
 * submission; the rest mark the row for review.
 */

/** Email-to-SMS gateways. Never a legitimate contact address on a form. */
const GATEWAY_DOMAINS = [
  "txt.att.net",
  "vtext.com",
  "tmomail.net",
  "messaging.sprintpcs.com",
  "vzwpix.com",
  "mms.att.net",
  "pm.sprint.com",
  "msg.fi.google.com",
  "email.uscc.net",
  "sms.cricketwireless.net",
];

/** Free throwaway domains that show up in scripted submissions. */
const DISPOSABLE_DOMAINS = [
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "yopmail.com",
  "trashmail.com",
  "sharklasers.com",
];

/**
 * Random-string detector. Real words alternate vowels and consonants and
 * don't switch case mid-token; generated junk like "DvJUoFQFujmZJoj"
 * fails on both counts.
 *
 * Deliberately not run against names. Surnames legitimately break every
 * rule here (Krzyzewski is 20% vowels), and a rejected name is a lost
 * client.
 */
function looksGenerated(value: string): boolean {
  const token = value.trim();
  if (token.length < 8) return false;

  // Multiple words with spaces is almost always human.
  if (token.split(/\s+/).length > 2) return false;

  const letters = token.replace(/[^a-z]/gi, "");
  if (letters.length < 8) return false;

  const vowels = (letters.match(/[aeiou]/gi) ?? []).length;
  const vowelRatio = vowels / letters.length;

  // English runs roughly 35-45% vowels. Under 25% is not a word.
  const lowVowels = vowelRatio < 0.25;

  // Count case flips: "DvJUoFQ" flips constantly, "Marblehead" flips once.
  let flips = 0;
  for (let i = 1; i < letters.length; i++) {
    const prevUpper = letters[i - 1] === letters[i - 1].toUpperCase();
    const currUpper = letters[i] === letters[i].toUpperCase();
    if (prevUpper !== currUpper) flips++;
  }
  const chaoticCase = flips / letters.length > 0.4;

  // Five or more consonants in a row.
  const consonantRun = /[bcdfghjklmnpqrstvwxyz]{5,}/i.test(letters);

  return lowVowels || chaoticCase || consonantRun;
}

export type SpamVerdict = { spam: false } | { spam: true; reason: string };

export function checkSubmission(input: {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  contactTime?: string;
  website?: string;
}): SpamVerdict {
  // 1. Honeypot.
  if (input.website) return { spam: true, reason: "honeypot" };

  const email = input.email?.trim().toLowerCase() ?? "";
  const domain = email.split("@")[1] ?? "";

  // 2. Gateway and disposable addresses.
  if (GATEWAY_DOMAINS.includes(domain)) {
    return { spam: true, reason: `sms-gateway:${domain}` };
  }
  if (DISPOSABLE_DOMAINS.includes(domain)) {
    return { spam: true, reason: `disposable:${domain}` };
  }

  // 3. Phone, when given, should have 10 or 11 digits.
  if (input.phone) {
    const digits = input.phone.replace(/\D/g, "");
    if (digits.length > 0 && (digits.length < 10 || digits.length > 11)) {
      return { spam: true, reason: `phone-digits:${digits.length}` };
    }
  }

  // 4. Generated text. Name is excluded on purpose — see looksGenerated.
  for (const [field, value] of Object.entries({
    message: input.message,
    contactTime: input.contactTime,
  })) {
    if (value && looksGenerated(value)) {
      return { spam: true, reason: `generated-text:${field}` };
    }
  }

  // 5. A real message has whitespace in it.
  const message = input.message?.trim() ?? "";
  if (message.length > 12 && !/\s/.test(message)) {
    return { spam: true, reason: "message-single-token" };
  }

  // 6. Link spam.
  const links = (message.match(/https?:\/\//gi) ?? []).length;
  if (links >= 2) return { spam: true, reason: `links:${links}` };

  return { spam: false };
}

/** Plain-English versions of the reasons checkSubmission and BotID give. */
export function describeFlag(reason: string): string {
  const split = reason.indexOf(":");
  const kind = split === -1 ? reason : reason.slice(0, split);
  const detail = split === -1 ? "" : reason.slice(split + 1);

  switch (kind) {
    case "sms-gateway":
      return `Email is a text-message gateway (${detail})`;
    case "disposable":
      return `Disposable email address (${detail})`;
    case "phone-digits":
      return `Phone number has ${detail} digits`;
    case "generated-text":
      return `The ${detail} field looks machine-generated`;
    case "message-single-token":
      return "Message is a single word or token";
    case "links":
      return `Message contains ${detail} links`;
    case "botid":
      return "Vercel BotID identified a bot";
    default:
      return reason;
  }
}
