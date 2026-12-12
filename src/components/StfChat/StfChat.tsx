import { useCallback, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { STF_CHAT_MAX_CHARS, STF_CHAT_SUGGESTIONS } from "../../data/stfChat";
import { TRAVEL_FUND_EMAIL } from "../../data/travelFund";
import { useAutoGrowTextarea } from "../../hooks/useAutoGrowTextarea";
import { useEscapeToClose } from "../../hooks/useEscapeToClose";
import { useFocusOnOpen } from "../../hooks/useFocusOnOpen";
import { useScrollToNewest } from "../../hooks/useScrollToNewest";
import { useSessionStorageState } from "../../hooks/useSessionStorageState";
import Icon from "../Icon";
import { askServer, CHAT_URL, emailLink, WELCOME, type Message } from "./chatServer";
import Linkified from "./Linkified";

const STORAGE_KEY = "stf-chat-messages"; // where the conversation is kept while the browser tab is open
const MAX_INPUT_HEIGHT = 120; // the text box grows with the question up to this many pixels

// Phones (up to 520px wide) show the panel full screen; wider screens show it as a box above the round button.
const PANEL =
  "fixed inset-0 flex h-dvh flex-col overflow-hidden bg-card shadow-float " +
  "transition-[opacity,translate] duration-200 ease-out-soft starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none " +
  "min-[521px]:absolute min-[521px]:inset-auto min-[521px]:bottom-[72px] min-[521px]:right-0 min-[521px]:h-[min(600px,calc(100vh-120px))] " +
  "min-[521px]:w-[380px] min-[521px]:rounded-lg min-[521px]:border min-[521px]:border-line";
/** A button in the panel's navy header. On navy, the focus outline is turquoise so it can be seen. */
const HEADER_BUTTON =
  "rounded-sm text-white transition-colors duration-150 hover:bg-white/15 active:bg-white/25 focus-visible:outline-turquoise";
const BUBBLE = "max-w-[85%] whitespace-pre-wrap rounded-[16px] px-[13px] py-2.5 text-[16px] leading-[1.45] [overflow-wrap:anywhere] min-[521px]:text-[14.5px]";
const DOT = "size-[7px] rounded-pill bg-mute animate-pulse motion-reduce:animate-none";

/** The speech bubble drawn on the round button. */
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3C6.5 3 2 6.8 2 11.5c0 2.3 1.1 4.4 2.9 5.9-.2 1.4-.8 2.7-1.8 3.7 2 0 3.8-.7 5.2-1.8 1.2.4 2.4.6 3.7.6 5.5 0 10-3.8 10-8.4S17.5 3 12 3Z"
      />
    </svg>
  );
}

/** The paper plane on the Send button. */
function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d="M3 20.5 21 12 3 3.5v6.6l12 1.9-12 1.9Z" />
    </svg>
  );
}

/** Finds the user question that directly preceded assistant message `index`, for the pre-filled email button. */
function questionBefore(messages: Message[], index: number) {
  for (let i = index - 1; i >= 0; i -= 1) {
    if (messages[i].role === "user") return messages[i].content;
  }
  return "";
}

/**
 * Chat bubble for the Student Travel Fund page.
 *
 * Questions go to the "STF Chat" Google Apps Script web app (its URL is in VITE_STF_CHAT_URL).
 * That script answers only from the STF FAQ. When it can't answer, it says to email TESC,
 * and this shows an email button. If VITE_STF_CHAT_URL isn't set, the bubble doesn't show at all.
 */
export default function StfChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useSessionStorageState<Message[]>(STORAGE_KEY, [WELCOME]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  // goes up by one each time a new chat is started, so an answer to the chat before it can be told apart
  const chatNumber = useRef(0);
  const inFlight = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const closeChat = useCallback(() => setOpen(false), []);

  useEscapeToClose(open, closeChat);
  useScrollToNewest(listRef, messages.length, waiting, open);
  useFocusOnOpen(open, inputRef, toggleButtonRef);
  useAutoGrowTextarea(inputRef, draft, MAX_INPUT_HEIGHT);

  if (!CHAT_URL) return null;

  const onlyWelcome = messages.length === 1;
  const tooLong = draft.length > STF_CHAT_MAX_CHARS;

  async function send(text: string) {
    const content = text.trim();
    if (!content || waiting || content.length > STF_CHAT_MAX_CHARS) return;
    const history: Message[] = [...messages, { role: "user", content }];
    setMessages(history);
    setDraft("");
    setWaiting(true);
    const askedIn = chatNumber.current;
    const controller = new AbortController();
    inFlight.current = controller;
    const answer = await askServer(history, controller.signal);
    if (inFlight.current === controller) inFlight.current = null;
    // "New chat" was pressed while the server was answering: this answer belongs to the chat that was cleared
    if (askedIn !== chatNumber.current) return;
    setMessages((previous) => [...previous, answer]);
    setWaiting(false);
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    send(draft);
  }

  /** Enter sends the question. Shift+Enter starts a new line. (isComposing: Enter is picking a word in an input method.) */
  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send(draft);
    }
  }

  function startNewChat() {
    chatNumber.current += 1;
    inFlight.current?.abort();
    inFlight.current = null;
    setMessages([WELCOME]);
    setDraft("");
    setWaiting(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-[1000] font-body text-text min-[521px]:bottom-5 min-[521px]:right-5">
      {open && (
        <section className={PANEL} role="dialog" aria-label="Student Travel Fund chat assistant">
          <header className="flex items-center justify-between gap-2 bg-navy py-3.5 pl-[18px] pr-3 text-white">
            <div>
              <h2 className="font-display text-[17px] font-bold leading-tight">STF Assistant</h2>
              <p className="mt-0.5 text-[12.5px] text-white/85">Answers from the STF FAQ</p>
            </div>
            <div className="flex items-center gap-1">
              {!onlyWelcome && (
                <button type="button" className={`${HEADER_BUTTON} whitespace-nowrap px-2.5 py-1.5 text-[13px] font-bold underline underline-offset-4`} onClick={startNewChat}>
                  New chat
                </button>
              )}
              <button type="button" className={`${HEADER_BUTTON} grid size-9 place-items-center`} aria-label="Close chat" onClick={closeChat}>
                <Icon name="close" className="size-5" />
              </button>
            </div>
          </header>

          <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3.5 pb-2 pt-4" ref={listRef} aria-live="polite">
            {messages.map((message, index) =>
              message.role === "user" ? (
                <div key={index} className="flex flex-col items-end gap-1.5">
                  <div className={`${BUBBLE} rounded-br-sm bg-ink text-on-ink`}>
                    <Linkified text={message.content} />
                  </div>
                </div>
              ) : (
                <div key={index} className="flex flex-col items-start gap-1.5">
                  <div className={`${BUBBLE} rounded-bl-sm bg-soft text-text [&_a]:font-bold [&_a]:text-ink`}>
                    <Linkified text={message.content} />
                  </div>
                  {message.needsHuman && (
                    <a
                      className="rounded-pill border-[1.5px] border-ink px-3 py-[7px] text-[13px] font-bold text-ink transition-colors duration-150 hover:bg-ink hover:text-on-ink active:scale-[.97]"
                      href={emailLink(questionBefore(messages, index))}
                    >
                      Email {TRAVEL_FUND_EMAIL}
                    </a>
                  )}
                </div>
              ),
            )}
            {waiting && (
              <div className="flex flex-col items-start">
                <div className="flex gap-[5px] rounded-[16px] rounded-bl-sm bg-soft px-4 py-3.5" role="img" aria-label="The assistant is typing">
                  <span className={DOT} />
                  <span className={`${DOT} [animation-delay:200ms]`} />
                  <span className={`${DOT} [animation-delay:400ms]`} />
                </div>
              </div>
            )}
            {onlyWelcome && !waiting && (
              <div className="mt-1 flex flex-wrap gap-2">
                {STF_CHAT_SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="rounded-pill border border-hair bg-card px-3 py-2 text-left text-[13.5px] text-ink transition-colors duration-150 hover:border-ink hover:bg-soft active:scale-[.97]"
                    onClick={() => send(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="mx-3 mt-2 flex items-end gap-2 rounded-[22px] border border-line bg-card py-1.5 pl-3.5 pr-1.5 transition-colors duration-150 focus-within:border-ink"
            onSubmit={handleSubmit}
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              placeholder="Ask about the Student Travel Fund..."
              aria-label="Your question"
              className="max-h-[120px] flex-1 resize-none bg-transparent py-2 text-[16px] leading-[1.4] text-text outline-none placeholder:text-mute focus-visible:outline-none min-[521px]:text-[14.5px]"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleInputKeyDown}
            />
            <button
              type="submit"
              className="grid size-9 flex-none place-items-center rounded-pill bg-ink text-on-ink transition-colors duration-150 hover:bg-ink-deep active:scale-[.94] disabled:cursor-default disabled:bg-line disabled:text-mute disabled:active:scale-100"
              aria-label="Send"
              disabled={!draft.trim() || waiting || tooLong}
            >
              <SendIcon />
            </button>
          </form>
          <p className="mx-3.5 mb-3 mt-1.5 text-center text-[11.5px] leading-[1.4] text-mute">
            {tooLong ? (
              <span className="font-bold text-text">
                Please keep it under {STF_CHAT_MAX_CHARS} characters ({draft.length} now).
              </span>
            ) : (
              <>
                Automated assistant: it can make mistakes and can't see your application. For anything else, email{" "}
                <a href={emailLink("")} className="text-ink underline underline-offset-2 hover:text-ink-deep">
                  {TRAVEL_FUND_EMAIL}
                </a>
                .
              </>
            )}
          </p>
        </section>
      )}

      <button
        ref={toggleButtonRef}
        type="button"
        className={`ml-auto h-14 items-center gap-2 rounded-pill bg-ink text-[16px] font-bold text-on-ink shadow-float transition-[background-color,translate,scale] duration-150 hover:-translate-y-0.5 hover:bg-ink-deep active:translate-y-0 active:scale-[.97] ${
          open ? "hidden w-14 justify-center min-[521px]:flex" : "flex pl-4 pr-5"
        }`}
        aria-label={open ? "Close chat" : "Ask the Student Travel Fund assistant"}
        aria-expanded={open}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        {open ? <Icon name="close" className="size-5" /> : <ChatIcon />}
        {!open && <span>Questions?</span>}
      </button>
    </div>
  );
}
