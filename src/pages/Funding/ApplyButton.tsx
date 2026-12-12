import { BUTTON } from "../../components/ui";

/** A solid button that opens a fund's Google Form application in a new tab. */
export default function ApplyButton({
  href,
  label,
  ariaLabel,
  className = "",
}: {
  href: string;
  label: string;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${BUTTON.solid} text-center leading-snug max-sm:px-5 max-sm:text-[15px] ${className}`}
      aria-label={ariaLabel}
    >
      {label}
    </a>
  );
}
