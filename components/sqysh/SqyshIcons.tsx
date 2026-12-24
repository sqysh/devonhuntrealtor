import type { SVGProps } from "react";

// Small line icons for Sqysh's menu, drawn inline so the site needs no icon library. All decorative (aria-hidden).
const PATHS = {
  snowflake: "M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7M9 4l3 3 3-3M9 20l3-3 3 3",
  back: "M19 12H5M11 18l-6-6 6-6",
  close: "M18 6 6 18M6 6l12 12",
  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 16v-5M12 8h.01",
  heart:
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z",
  idea: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z",
  devices: "M3 5h14v10H3zM7 19h6M10 15v4M17 9h4v11h-4z",
  letter: "M3 6h18v12H3zM3 7l9 6 9-6",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z",
  pause: "M9 5v14M15 5v14",
  play: "M7 4v16l13-8Z",
  spinner: "M21 12a9 9 0 1 1-6.2-8.6",
  storm:
    "M7 15a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19 8a4 4 0 0 1 0 7M8 19h.01M12 21h.01M16 19h.01M12 17h.01",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z",
  message: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  chat: "M4 4h16v12H8l-4 4zM8 9h8M8 12h5",
} as const;

export type SqyshIconName = keyof typeof PATHS;

export function SqyshIcon({
  name,
  ...props
}: { name: SqyshIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
