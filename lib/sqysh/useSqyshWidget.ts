import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SQYSH, type SqyshView } from "./sqysh.constants";
import { usePrefersReducedMotion } from "./ambient";
import { useTypewriter, type SqyshMessage } from "./useTypewriter";

const VIEWS: SqyshView[] = ["menu", "feature", "contact", "sent"];

/**
 * Sqysh's menu: open or closed, which screen it is on, and what he says
 * there, typed out a letter at a time. Adapted from zosiavanmeter's, with
 * its sounds and analytics left out.
 */
export function useSqyshWidget() {
  const reduce = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<SqyshView>("menu");
  const [opens, setOpens] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  const line = SQYSH.speech[view];
  // A new id each time he starts a line (a new screen, or the menu opened
  // again), so the typewriter starts over.
  const lineId = opens * 10 + VIEWS.indexOf(view);
  const message = useMemo<SqyshMessage | null>(
    () => (open ? { id: lineId, text: line } : null),
    [open, lineId, line],
  );
  const { text, done } = useTypewriter(message, SQYSH.typeMs, reduce);

  const close = useCallback(() => {
    setOpen(false);
    // Back to the start next time, but keep a half-written request in
    // case it was closed by mistake
    setView((current) => (current === "feature" ? current : "menu"));
  }, []);

  // Escape, or a tap anywhere outside him and his menu, puts it away.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const onDown = (event: PointerEvent) =>
      !root.current?.contains(event.target as Node) && close();
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  const toggle = useCallback(() => {
    if (open) return close();
    setOpens((n) => n + 1);
    setOpen(true);
  }, [open, close]);

  return {
    root,
    open,
    view,
    line,
    text,
    // Nothing is typing while closed, so the menu counts as finished.
    done: done || !message,
    talking: open && Boolean(message) && !done,
    toggle,
    close,
    show: setView,
    back: () => setView("menu"),
  };
}

export type SqyshWidget = Omit<ReturnType<typeof useSqyshWidget>, "root">;
