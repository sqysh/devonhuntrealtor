"use client";

import { useId } from "react";
import { SQYSH } from "@/lib/sqysh/sqysh.constants";
import { REST_FRAME } from "@/lib/sqysh/rig";
import { TENT_IDS } from "@/lib/sqysh/tentacle";
import {
  YETI_ART,
  YETI_FANGS,
  YETI_LID_SKIN,
  YETI_SMILE,
} from "@/lib/sqysh/yeti";
import { useSqyshRig } from "@/lib/sqysh/useSqyshRig";

const { art } = SQYSH;

// Ported from zosiavanmeter. The squishy Sqysh, the same rig as sqysh.com, dressed as the yeti: a shaggy white mop with cream horns and a frost-blue face,
// drawn by hand (public/images/sqysh-yeti-art.webp). The drawing rides his body, so it squashes and stretches with him; his own
// tentacles and body still move underneath, hidden, and his live eyes, smile and fangs sit over the drawing's face.
// Click or tap him to boop; with a mouse, drag him and let go. The rig is driven by useSqyshRig.
export function SqyshMascot({
  size,
  onBoop,
  label,
  expanded,
  talking,
}: {
  size: number;
  onBoop: () => void;
  label: string;
  expanded: boolean;
  talking: boolean;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const skinId = `sq-skin-${uid}`;
  const glowId = `sq-glow-${uid}`;
  const liftId = `sq-lift-${uid}`;
  const clipId = `sq-skirt-${uid}`;
  const mouthId = `sq-mouth-${uid}`;
  const skin = `url(#${skinId})`;
  const { svgRef, handlers } = useSqyshRig({
    size,
    talking,
    liftFilter: `url(#${liftId})`,
    onBoop,
  });

  return (
    <button
      type="button"
      data-silent
      {...handlers}
      aria-label={label}
      aria-expanded={expanded}
      className="relative z-10 block cursor-pointer touch-manipulation select-none border-none bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <svg
        ref={svgRef}
        width={size}
        height={size * 1.08}
        viewBox="0 0 240 258"
        overflow="visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={skinId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="170"
            y2="170"
            spreadMethod="repeat"
          >
            <stop offset="0" stopColor={art.skin[0]} />
            <stop offset="0.5" stopColor={art.skin[1]} />
            <stop offset="1" stopColor={art.skin[0]} />
          </linearGradient>
          <radialGradient id={glowId}>
            <stop offset="0" stopOpacity="0.55" stopColor={art.glow} />
            <stop offset="1" stopOpacity="0" stopColor={art.glow} />
          </radialGradient>
          {/* The skirt band, redrawn over a tentacle crossing in front */}
          <clipPath id={clipId}>
            <rect
              data-part="skirtRect"
              x="-400"
              y={REST_FRAME.skirtY}
              width="1200"
              height="600"
            />
          </clipPath>
          {/* Lifts that tentacle off the body: a touch brighter, with a soft shadow cast down onto his tummy only */}
          <filter id={liftId} x="-20%" y="-20%" width="140%" height="160%">
            <feComponentTransfer in="SourceGraphic" result="bright">
              <feFuncR type="linear" slope="1.12" />
              <feFuncG type="linear" slope="1.12" />
              <feFuncB type="linear" slope="1.12" />
            </feComponentTransfer>
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
            <feOffset in="blur" dy="6" result="drop" />
            <feComposite
              in="drop"
              in2="SourceAlpha"
              operator="out"
              result="below"
            />
            <feFlood floodColor="#000" floodOpacity="0.22" />
            <feComposite in2="below" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="bright" />
            </feMerge>
          </filter>
        </defs>

        {/* First paint is the rig's rest pose; the rig takes over on mount */}
        <g data-part="char" transform={REST_FRAME.char}>
          <ellipse
            data-part="glow"
            fill={`url(#${glowId})`}
            {...REST_FRAME.glow}
          />
          {/* The yeti is a picture, tentacles and all, so his own stay hidden (the rig still moves them, and the picture follows) */}
          {TENT_IDS.map((id) => (
            <path
              key={id}
              data-part={`t-${id}`}
              d={REST_FRAME.tents[id]}
              fill={skin}
              visibility="hidden"
            />
          ))}
          <path
            data-part="body"
            d={REST_FRAME.body}
            fill={skin}
            visibility="hidden"
          />
          <path
            data-part="skirtOver"
            d={REST_FRAME.body}
            fill={skin}
            clipPath={`url(#${clipId})`}
            display="none"
            visibility="hidden"
          />
          <image
            data-part="yetiArt"
            {...YETI_ART}
            preserveAspectRatio="none"
            {...REST_FRAME.yetiArt}
          />
          <g data-part="face" transform={REST_FRAME.face}>
            <ellipse data-part="eyeL" fill={art.eye} {...REST_FRAME.eyeL} />
            <ellipse data-part="eyeR" fill={art.eye} {...REST_FRAME.eyeR} />
            <ellipse data-part="hlL" fill={art.highlight} {...REST_FRAME.hlL} />
            <ellipse data-part="hlR" fill={art.highlight} {...REST_FRAME.hlR} />
            {/* His scowl: lids slanting down over his eyes */}
            <path
              data-part="yetiLidL"
              fill={YETI_LID_SKIN[0]}
              {...REST_FRAME.yetiLidL}
            />
            <path
              data-part="yetiLidR"
              fill={YETI_LID_SKIN[1]}
              {...REST_FRAME.yetiLidR}
            />
            <path
              data-part="yetiScowl"
              fill="none"
              stroke={art.ink}
              strokeWidth={2.2}
              strokeLinecap="round"
              {...REST_FRAME.yetiScowl}
            />
            {/* His brows are drawn into the picture, so the rig's stay hidden */}
            <g visibility="hidden">
              <path
                data-part="browL"
                fill="none"
                stroke={art.eye}
                strokeWidth={5}
                strokeLinecap="round"
                {...REST_FRAME.browL}
              />
              <path
                data-part="browR"
                fill="none"
                stroke={art.eye}
                strokeWidth={5}
                strokeLinecap="round"
                {...REST_FRAME.browR}
              />
            </g>
            <path
              data-part="yetiSmile"
              d={YETI_SMILE}
              fill="none"
              stroke={art.ink}
              strokeWidth={2.1}
              strokeLinecap="round"
              {...REST_FRAME.yetiSmile}
            />
            {/* His mouth sits higher up, where the drawing's is: the rig moves the hidden one and a copy shows at the drawing's mouth */}
            <g visibility="hidden">
              <ellipse
                id={mouthId}
                data-part="mouth"
                fill={art.eye}
                {...REST_FRAME.mouth}
              />
            </g>
            <g data-part="yetiMouth" {...REST_FRAME.yetiMouth}>
              <use href={`#${mouthId}`} visibility="visible" />
            </g>
            <path
              data-part="yetiFangs"
              d={YETI_FANGS}
              fill={art.fang}
              stroke={art.fangEdge}
              strokeWidth={0.6}
              strokeLinejoin="round"
              {...REST_FRAME.yetiFangs}
            />
          </g>
        </g>
      </svg>
    </button>
  );
}
