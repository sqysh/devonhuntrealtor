"use client";

import type { CSSProperties } from "react";
import { motion, type Transition } from "framer-motion";
import { SQYSH } from "@/lib/sqysh/sqysh.constants";
import type { SqyshWidget } from "@/lib/sqysh/useSqyshWidget";
import { SqyshIcon } from "./SqyshIcons";
import {
  SqyshContact,
  SqyshWebsiteForm,
  SqyshMenu,
  SqyshSent,
} from "./SqyshViews";
import { focusRing, sqyshEyebrow } from "./styles";

const TITLES = {
  menu: SQYSH.name,
  website: SQYSH.menu.website,
  contact: SQYSH.menu.contact,
  sent: SQYSH.name,
} as const;

/**
 * The iced-over menu above Sqysh (.sqysh-ice in globals.css), from
 * zosiavanmeter: frost gathered in the corners, a slow snowfall behind the
 * words, and icicles hanging off its bottom edge toward him. The whole
 * line he says is read out at once; the typing is for sighted visitors.
 */
export function SqyshPanel({ widget }: { widget: SqyshWidget }) {
  const { view, line, text, done } = widget;

  return (
    <motion.div
      role="dialog"
      aria-label={SQYSH.labels.dialog}
      {...SQYSH.motion.panel}
      transition={SQYSH.motion.spring as Transition}
      style={{ transformOrigin: "bottom left" }}
      className="sqysh-ice absolute bottom-full left-0 isolate mb-4 flex max-h-[calc(100dvh-8rem)] w-80 max-w-[calc(100vw-1.5rem)] flex-col border border-border bg-surface text-left normal-case tracking-normal text-foreground shadow-[0_24px_60px_-12px_rgba(18,48,74,0.45),inset_0_1px_0_var(--frost)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[radial-gradient(120%_60%_at_0%_0%,var(--ice),transparent_55%),radial-gradient(90%_50%_at_100%_100%,var(--ice),transparent_60%)] opacity-70"
      >
        {SQYSH.flakes.map(([left, delay, fall, size, drift]) => (
          <SqyshIcon
            key={left}
            name="snowflake"
            style={
              {
                left: `${left}%`,
                width: size * 2,
                height: size * 2,
                animationDelay: `${delay}s`,
                "--fall": `${fall}s`,
                "--drift": `${drift}px`,
              } as CSSProperties
            }
            className="sqysh-flake absolute -top-3 text-ice-deep opacity-0 motion-safe:animate-snowfall motion-reduce:hidden"
          />
        ))}
      </div>
      {/* Speech-bubble tail pointing down at Sqysh */}
      <span
        aria-hidden="true"
        className="absolute -bottom-1.5 left-8 size-3 rotate-45 border-b border-r border-border bg-surface"
      />
      {SQYSH.icicles.map(([left, length, width]) => (
        <span
          key={left}
          aria-hidden="true"
          style={{ left: `${left}%`, width, height: length }}
          className="pointer-events-none absolute top-full bg-linear-to-b from-ice to-ice-deep opacity-90 [clip-path:polygon(0_0,100%_0,55%_100%,45%_100%)]"
        />
      ))}

      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          {(view === "website" || view === "contact") && (
            <button
              type="button"
              onClick={widget.back}
              aria-label={SQYSH.labels.back}
              className={`-m-2 p-2 text-muted hover:text-foreground ${focusRing}`}
            >
              <SqyshIcon name="back" className="size-3.5" />
            </button>
          )}
          <p className={`${sqyshEyebrow} flex items-center gap-1.5`}>
            {view === "menu" && (
              <SqyshIcon name="snowflake" className="size-3" />
            )}
            {TITLES[view]}
          </p>
        </div>
        <button
          type="button"
          onClick={widget.close}
          aria-label={SQYSH.labels.closePanel}
          className={`-m-2 p-2 text-muted hover:text-foreground ${focusRing}`}
        >
          <SqyshIcon name="close" className="size-4" />
        </button>
      </div>

      <div className="min-h-0 space-y-3 overflow-y-auto overscroll-contain p-4">
        <p className="sr-only" role="status">
          {line}
        </p>
        <p
          aria-hidden="true"
          className="min-h-10 text-sm leading-relaxed text-foreground"
        >
          {text}
          {!done && (
            <span className="-mb-0.5 ml-0.5 inline-block h-4 w-px animate-pulse bg-accent" />
          )}
        </p>
        {done && view === "menu" && <SqyshMenu onShow={widget.show} />}
        {done && view === "website" && (
          <SqyshWebsiteForm onSent={() => widget.show("sent")} />
        )}
        {done && view === "contact" && <SqyshContact onLeave={widget.close} />}
        {done && view === "sent" && <SqyshSent onBack={widget.back} />}
      </div>
    </motion.div>
  );
}
