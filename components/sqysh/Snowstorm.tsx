"use client";

import { useMemo, type CSSProperties } from "react";
import { SQYSH } from "@/lib/sqysh/sqysh.constants";
import { useSnowstorm } from "@/lib/sqysh/ambient";
import { SqyshIcon } from "./SqyshIcons";

/**
 * The snowstorm from Sqysh's menu: flakes falling over the whole page,
 * behind Sqysh and never in the way of a click. Pausing the motion
 * freezes it ([data-motion-paused] in globals.css), and it's never drawn
 * under reduced motion.
 */
export function Snowstorm() {
  const snowing = useSnowstorm();

  // Fixed per visit, so the storm doesn't reshuffle on every render.
  const flakes = useMemo(
    () =>
      Array.from({ length: SQYSH.storm.flakes }, (_, i) => ({
        left: (i * 137.5) % 100,
        delay: -((i * 0.73) % 9),
        fall: 6 + ((i * 1.7) % 6),
        size: 4 + ((i * 3) % 7),
        drift: ((i * 29) % 80) - 40,
      })),
    [],
  );

  if (!snowing) return null;

  return (
    <div
      aria-hidden="true"
      className="sqysh-storm pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden"
    >
      {flakes.map((flake, i) => (
        <SqyshIcon
          key={i}
          name="snowflake"
          style={
            {
              left: `${flake.left}%`,
              width: flake.size * 2,
              height: flake.size * 2,
              animationDelay: `${flake.delay}s`,
              "--fall": `${flake.fall}s`,
              "--drift": `${flake.drift}px`,
              "--fall-to": "105vh",
            } as CSSProperties
          }
          className="absolute -top-4 animate-snowfall text-storm opacity-0"
        />
      ))}
    </div>
  );
}
