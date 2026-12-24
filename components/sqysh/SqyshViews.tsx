"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SQYSH, type SqyshView } from "@/lib/sqysh/sqysh.constants";
import {
  toggleMotionPaused,
  toggleSnowstorm,
  useMotionPaused,
  usePrefersReducedMotion,
  useSnowstorm,
} from "@/lib/sqysh/ambient";
import { sendWebsiteInquiry } from "@/lib/actions/public/sqysh/sendWebsiteInquiry";
import { DEVON } from "@/lib/schema/devon";
import { SqyshIcon } from "./SqyshIcons";
import { focusRing, sqyshField, sqyshOption } from "./styles";

const { motion: moves, menu, copy } = SQYSH;

/**
 * His four choices. The motion and snowstorm switches are left out when
 * the visitor's system already reduces motion: there's nothing to stop,
 * and a storm is the opposite of what they asked for.
 */
export function SqyshMenu({ onShow }: { onShow: (view: SqyshView) => void }) {
  const reduce = usePrefersReducedMotion();
  const paused = useMotionPaused();
  const snowing = useSnowstorm();

  return (
    <motion.div
      variants={moves.after}
      initial="hidden"
      animate="show"
      className="space-y-2"
    >
      {!reduce && (
        <motion.button
          variants={moves.item}
          type="button"
          onClick={toggleMotionPaused}
          aria-pressed={paused}
          className={sqyshOption}
        >
          <SqyshIcon
            name={paused ? "play" : "pause"}
            className="size-4 shrink-0 text-accent"
          />
          {paused ? menu.playMotion : menu.pauseMotion}
        </motion.button>
      )}
      {!reduce && (
        <motion.button
          variants={moves.item}
          type="button"
          onClick={toggleSnowstorm}
          aria-pressed={snowing}
          className={sqyshOption}
        >
          <SqyshIcon name="storm" className="size-4 shrink-0 text-accent" />
          {snowing ? menu.stopStorm : menu.startStorm}
        </motion.button>
      )}
      <motion.button
        variants={moves.item}
        type="button"
        onClick={() => onShow("website")}
        className={sqyshOption}
      >
        <SqyshIcon name="devices" className="size-4 shrink-0 text-accent" />
        {menu.website}
      </motion.button>
      <motion.button
        variants={moves.item}
        type="button"
        onClick={() => onShow("contact")}
        className={sqyshOption}
      >
        <SqyshIcon name="chat" className="size-4 shrink-0 text-accent" />
        {menu.contact}
      </motion.button>
    </motion.div>
  );
}

/** Ways to reach Devon: call, text, or the contact form. */
export function SqyshContact({ onLeave }: { onLeave: () => void }) {
  return (
    <motion.div
      variants={moves.after}
      initial="hidden"
      animate="show"
      className="space-y-2"
    >
      <motion.a
        variants={moves.item}
        href={DEVON.phoneHref}
        className={sqyshOption}
      >
        <SqyshIcon name="phone" className="size-4 shrink-0 text-accent" />
        {SQYSH.contact.call}
      </motion.a>
      <motion.a
        variants={moves.item}
        href={SQYSH.contact.smsHref}
        className={sqyshOption}
      >
        <SqyshIcon name="message" className="size-4 shrink-0 text-accent" />
        {SQYSH.contact.text}
      </motion.a>
      <motion.div variants={moves.item}>
        <Link href="/contact" onClick={onLeave} className={sqyshOption}>
          <SqyshIcon name="letter" className="size-4 shrink-0 text-accent" />
          {SQYSH.contact.message}
        </Link>
      </motion.div>
    </motion.div>
  );
}

/**
 * A website inquiry for the studio: a new site or a refresh. The email is
 * required, since an inquiry is no use without a way to answer it.
 */
export function SqyshWebsiteForm({ onSent }: { onSent: () => void }) {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const trap = useRef<HTMLInputElement>(null);
  // The writing-time check starts when this form opens, not on page load.
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return setError(SQYSH.errors.message);
    if (!email.trim()) return setError(SQYSH.errors.emailNeeded);
    setError("");
    setSending(true);
    try {
      const result = await sendWebsiteInquiry({
        message,
        email,
        website: trap.current?.value,
        openedAt: openedAt.current,
      });
      if (!result.ok) return setError(result.error);
      setMessage("");
      setEmail("");
      onSent();
    } catch {
      setError(SQYSH.errors.offline);
    } finally {
      setSending(false);
    }
  };

  return (
    <motion.form
      variants={moves.after}
      initial="hidden"
      animate="show"
      onSubmit={submit}
      noValidate
      className="relative space-y-3"
    >
      {/* Hidden from people, filled in by bots */}
      <label
        className="absolute -left-96 size-px overflow-hidden"
        aria-hidden="true"
      >
        {copy.trapLabel}
        <input
          ref={trap}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
      <motion.div variants={moves.item}>
        <label htmlFor="sqysh-message" className="sr-only">
          {SQYSH.speech.website}
        </label>
        <textarea
          id="sqysh-message"
          rows={4}
          maxLength={SQYSH.limits.message}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${sqyshField} resize-none`}
        />
      </motion.div>
      <motion.div variants={moves.item} className="space-y-1">
        <label htmlFor="sqysh-email" className="block text-xs text-muted">
          {copy.emailRequired}
        </label>
        <input
          id="sqysh-email"
          type="email"
          autoComplete="email"
          maxLength={SQYSH.limits.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={sqyshField}
        />
      </motion.div>
      <motion.a
        variants={moves.item}
        href={SQYSH.url}
        target="_blank"
        rel="noopener"
        className={`block text-xs text-accent hover:underline ${focusRing}`}
      >
        {copy.seeWork}
      </motion.a>
      {error && (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      )}
      <motion.button
        variants={moves.item}
        type="submit"
        disabled={sending || !message.trim() || !email.trim()}
        className={`inline-flex w-full items-center justify-center gap-2 bg-accent px-4 py-2.5 text-[10px] font-semibold uppercase tracking-label text-accent-contrast hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
      >
        <SqyshIcon
          name={sending ? "spinner" : "send"}
          className={`size-3.5 ${sending ? "animate-spin" : ""}`}
        />
        {sending ? copy.sending : copy.send}
      </motion.button>
    </motion.form>
  );
}

export function SqyshSent({ onBack }: { onBack: () => void }) {
  return (
    <motion.div variants={moves.after} initial="hidden" animate="show">
      <motion.button
        variants={moves.item}
        type="button"
        onClick={onBack}
        className={`text-[10px] font-semibold uppercase tracking-label text-muted hover:text-accent ${focusRing}`}
      >
        {copy.again}
      </motion.button>
    </motion.div>
  );
}
