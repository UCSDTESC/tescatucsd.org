import { Fragment } from "react";
import type { RichText as RichTextData } from "../data/richText";
import TextLink from "./TextLink";

/**
 * Draws one sentence from a data file. A data file cannot hold bold words or links directly, so a sentence
 * that has them is a list of pieces (src/data/richText.ts): this turns each piece into plain text, bold text or a link.
 */
export default function RichText({ text }: { text: RichTextData }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((part, index) => {
        if ("href" in part && part.href) {
          return (
            <TextLink key={index} href={part.href}>
              {part.text}
            </TextLink>
          );
        }
        if (part.bold) return <strong key={index}>{part.text}</strong>;
        return <Fragment key={index}>{part.text}</Fragment>;
      })}
    </>
  );
}
