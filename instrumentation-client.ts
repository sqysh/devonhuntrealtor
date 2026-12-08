import { initBotId } from "botid/client/core";

// Vercel BotID: invisible bot detection for the contact form. Server
// actions POST to the page they're on, so this protects /contact, where
// createContact reads the verdict with checkBotId().
initBotId({
  protect: [{ path: "/contact", method: "POST" }],
});
