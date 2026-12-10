// The fixed text of the Student Travel Fund chat (src/components/StfChat/).

/** The longest question the chat accepts. It must match the limit of the server (the "STF Chat" Apps Script). */
export const STF_CHAT_MAX_CHARS = 600;

/** The first message in a new chat. It is written by this site, not by the server. */
export const STF_CHAT_WELCOME =
  "Hi! I'm TESC's Student Travel Fund assistant. Ask me about applying, deadlines, receipts, or what STF covers.";

/** Questions offered as buttons while the chat is still empty. */
export const STF_CHAT_SUGGESTIONS = [
  "How do I apply?",
  "How much can I get?",
  "What do I submit after my trip?",
  "Can I get funding for summer travel?",
];
