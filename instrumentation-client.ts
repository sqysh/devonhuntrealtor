import { initBotId } from "botid/client/core";

// Vercel BotID: invisible bot detection. Server actions POST to the page
// they're on: the contact form posts to /contact (createContact), and
// Sqysh's website inquiry can post from any page (sendWebsiteInquiry).
initBotId({
  protect: [
    { path: "/", method: "POST" },
    { path: "/*", method: "POST" },
  ],
});
