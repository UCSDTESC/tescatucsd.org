import type { ReactNode } from "react";

// finds web addresses (first group) and email addresses (second group) in a text
const LINKS = /(https?:\/\/[^\s<>"')]+[^\s<>"').,!?:;])|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

/**
 * Shows a chat message with its web addresses and email addresses turned into links.
 * The text is cut into pieces and drawn by React, so nothing in a message can run as HTML.
 */
export default function Linkified({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINKS)) {
    const [found, url, email] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      url ? (
        <a key={match.index} href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {url}
        </a>
      ) : (
        <a key={match.index} href={`mailto:${email}`} className="underline underline-offset-2">
          {email}
        </a>
      ),
    );
    last = match.index + found.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
