import { DEVON } from "@/lib/schema/devon";

/**
 * Sqysh, the studio's mascot, dressed as the yeti: a hand drawing
 * (public/images/sqysh-yeti-art.webp) riding the squishy spring rig in
 * lib/sqysh, ported from zosiavanmeter. He sits fixed in the bottom-left
 * corner; tap him and his iced-over menu opens above him.
 */
export const SQYSH = {
  name: "Sqysh",
  url: "https://www.sqysh.com/?utm_source=devonhuntrealtor&utm_medium=referral&utm_campaign=sqysh_widget",
  labels: {
    open: "Menu from Sqysh",
    close: "Close Sqysh",
    back: "Back",
    closePanel: "Close",
    dialog: "Sqysh",
  },
  size: { closed: 52, open: 72 },
  // The rig's own colors. His body and tentacles stay hidden under the
  // drawing, so only the glow, eyes, scowl and fangs show.
  art: {
    skin: ["#f0c75a", "#c9961c"],
    glow: "#cdeeff",
    eye: "#0F1115",
    highlight: "#FFFFFF",
    ink: "#1c2a44",
    fang: "#fff",
    fangEdge: "#9db4ca",
  },
  typeMs: 22,

  speech: {
    menu: "Hi, I’m Sqysh! I built this site for Devon. What can I do for you?",
    website:
      "I build websites like this one for realtors and small businesses, and refresh old ones. Tell me a little about yours!",
    contact:
      "Devon’s the one to talk to about buying, selling or renting. Call or text him, or send a message.",
    sent: "Thank you! That came straight to me.",
  },

  menu: {
    pauseMotion: "Stop the motion",
    playMotion: "Start the motion",
    startStorm: "Start a snowstorm",
    stopStorm: "Stop the snowstorm",
    website: "Need a website?",
    contact: "Contact Devon",
  },

  contact: {
    call: `Call ${DEVON.phoneDisplay}`,
    text: "Send a text",
    message: "Send a message",
    smsHref: `sms:${DEVON.phoneHref.replace("tel:", "")}`,
  },

  copy: {
    emailRequired: "Your email, so I can get back to you",
    send: "Send to Sqysh",
    sending: "Sending",
    again: "Back to start",
    trapLabel: "Leave this empty",
    seeWork: "See my work at sqysh.com →",
  },

  limits: { message: 3000, email: 254 },
  errors: {
    message: "Write a message first",
    email: "Please enter a valid email address",
    emailNeeded: "Add your email so I can get back to you",
    offline: "That didn’t send. Please check your connection and try again.",
  },

  // The menu springs open from him, and what follows his speech rises in
  // one item at a time once he's finished talking.
  motion: {
    panel: {
      initial: { opacity: 0, y: 12, scale: 0.92 },
      animate: { opacity: 1, y: 0, scale: 1 },
      exit: { opacity: 0, y: 12, scale: 0.92 },
    },
    spring: { type: "spring", stiffness: 420, damping: 28 },
    after: { hidden: {}, show: { transition: { staggerChildren: 0.06 } } },
    item: {
      hidden: { opacity: 0, y: 6 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.2, ease: "easeOut" },
      },
    },
  },
  // Snowflakes drifting down behind the menu: [left %, delay s, fall s, size px, sideways drift px]
  flakes: [
    [8, 0, 7, 5, 14],
    [22, 2.6, 9, 3, -10],
    [37, 1.2, 8, 4, 18],
    [55, 4.1, 10, 3, -14],
    [68, 0.7, 7.5, 5, 10],
    [81, 3.3, 9, 4, -18],
    [93, 5.2, 8.5, 3, 8],
  ],
  // Icicles hanging off the bottom edge of the menu toward the yeti: [left %, length px, width px]
  icicles: [
    [10, 9, 7],
    [17, 14, 8],
    [24, 6, 6],
    [33, 11, 7],
    [41, 17, 9],
    [49, 8, 6],
    [57, 12, 8],
    [65, 5, 5],
    [72, 10, 7],
  ],
  // The snowstorm: how many flakes cover the whole page.
  storm: { flakes: 70 },
} as const;

export type SqyshView = "menu" | "website" | "contact" | "sent";
