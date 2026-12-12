// Talks to the "STF Chat" Google Apps Script web app, which answers questions from the Student Travel Fund FAQ.
// The script's code is not in this repository. Its address is in the VITE_STF_CHAT_URL setting (.env).
import { STF_CHAT_WELCOME } from "../../data/stfChat";
import { TRAVEL_FUND_EMAIL } from "../../data/travelFund";
import { loadJson, saveJson } from "../../utils/storage";

/** The address questions are sent to. When it is empty, the chat is not shown at all. */
export const CHAT_URL: string | undefined = import.meta.env.VITE_STF_CHAT_URL;

const SESSION_KEY = "stf-chat-session";
const TIMEOUT_MS = 30000; // give up on an answer after 30 seconds

/** One message in the chat. */
export type Message = {
  role: "user" | "assistant";
  content: string;
  /** The server's signature on its own answer. It is sent back with the history, so the server can trust it. Never remove it. */
  sig?: string;
  /** True when the server could not answer: the chat then shows an "Email ..." button. */
  needsHuman?: boolean;
  /** True for messages written by this page (the welcome, a network error). They are never sent to the server. */
  local?: boolean;
};

/** The first message of every chat. */
export const WELCOME: Message = { role: "assistant", local: true, content: STF_CHAT_WELCOME };

const NETWORK_ERROR = `Sorry, I couldn't connect just now. Please try again, or email ${TRAVEL_FUND_EMAIL}.`;

/** A random name for this browser, made once and kept, so the server can limit how often one visitor asks. */
function sessionId(): string {
  let id = loadJson<string>(() => localStorage, SESSION_KEY, "");
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    saveJson(() => localStorage, SESSION_KEY, id);
  }
  return id;
}

/** An email link to TESC with the visitor's question already written in the message. */
export function emailLink(question: string): string {
  const subject = encodeURIComponent("Student Travel Fund question");
  const body = encodeURIComponent(question ? `Hi TESC,\n\n${question}\n\nThanks,\n` : "Hi TESC,\n\n");
  return `mailto:${TRAVEL_FUND_EMAIL}?subject=${subject}&body=${body}`;
}

/** Sends the whole conversation to the server and returns its answer. If that fails, returns an error message to show instead. */
export async function askServer(history: Message[], signal?: AbortSignal): Promise<Message> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  function forwardAbort() {
    controller.abort();
  }
  if (signal?.aborted) controller.abort();
  else signal?.addEventListener("abort", forwardAbort, { once: true });

  try {
    if (!CHAT_URL) throw new Error("missing chat URL");
    // text/plain keeps this a "simple" request, which Google Apps Script web apps accept from other sites.
    const response = await fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        session: sessionId(),
        messages: history.filter((message) => !message.local).map(({ role, content, sig }) => ({ role, content, sig })),
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (typeof data.reply !== "string") throw new Error("bad reply");
    return { role: "assistant", content: data.reply, sig: data.sig, needsHuman: !!data.needsHuman };
  } catch {
    return { role: "assistant", content: NETWORK_ERROR, needsHuman: true, local: true };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", forwardAbort);
  }
}
