import { initBotId } from "botid/client/core";

// Vercel BotID: invisible bot detection. Server actions POST to the page
// they're on: the contact form posts to /contact (createContact), and
// Sqysh's feature request can post from any page (sendFeatureRequest).
initBotId({
  protect: [
    { path: "/", method: "POST" },
    { path: "/*", method: "POST" },
  ],
});
