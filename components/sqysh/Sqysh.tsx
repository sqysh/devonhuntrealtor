"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useMotionPaused } from "@/lib/sqysh/ambient";
import { SQYSH } from "@/lib/sqysh/sqysh.constants";
import { useSqyshWidget } from "@/lib/sqysh/useSqyshWidget";
import { SqyshMascot } from "./SqyshMascot";
import { SqyshPanel } from "./SqyshPanel";
import { Snowstorm } from "./Snowstorm";

/**
 * Sqysh, dressed as the yeti, pinned to the bottom-left corner on every
 * page. Tap him and his iced-over menu opens above him: stop the page's
 * motion, start a snowstorm, ask about a website, or contact Devon.
 */
export function Sqysh() {
  const { root, ...widget } = useSqyshWidget();
  const paused = useMotionPaused();

  // Lets CSS freeze the snow anywhere on the page while motion is paused.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-motion-paused", paused);
  }, [paused]);

  return (
    <>
      <Snowstorm />
      <div
        ref={root}
        className={`fixed bottom-3 left-3 sm:bottom-5 sm:left-5 ${widget.open ? "z-70" : "z-60"}`}
        style={{
          marginLeft: "env(safe-area-inset-left, 0px)",
          marginBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <AnimatePresence>
          {widget.open && <SqyshPanel widget={widget} />}
        </AnimatePresence>
        <SqyshMascot
          size={widget.open ? SQYSH.size.open : SQYSH.size.closed}
          onBoop={widget.toggle}
          talking={widget.talking}
          label={widget.open ? SQYSH.labels.close : SQYSH.labels.open}
          expanded={widget.open}
        />
      </div>
    </>
  );
}
