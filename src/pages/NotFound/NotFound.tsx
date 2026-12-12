import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { BUTTON, CONTAINER } from "../../components/ui";
import { DISCORD_URL } from "../../data/links";
import { useRedirect } from "../../hooks/useRedirect";

/**
 * One short message with two buttons. It is used for two things (see the routes in App.tsx):
 *  - any address the site does not have: "Page not found"
 *  - /discord (`discord`): it says Discord is opening, then sends the visitor to the invite link
 */
export default function NotFound({ discord = false }: { discord?: boolean }) {
  useRedirect(DISCORD_URL, discord);

  if (discord) {
    return (
      <>
        <PageHeader title="Opening Discord…">If Discord does not open in a few seconds, use the button below.</PageHeader>
        <div className={`${CONTAINER} flex flex-wrap gap-3 pb-16`}>
          <a href={DISCORD_URL} className={BUTTON.solid}>
            Open the TESC Discord
          </a>
          <Link to="/" className={BUTTON.line}>
            Back to the homepage
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Page not found">This address does not match a page on the TESC site. The link may be old or mistyped.</PageHeader>
      <div className={`${CONTAINER} flex flex-wrap gap-3 pb-16`}>
        <Link to="/" className={BUTTON.solid}>
          Back to the homepage
        </Link>
        <Link to="/events" className={BUTTON.line}>
          See events
        </Link>
      </div>
    </>
  );
}
