import { useEffect } from "react";
import { Link } from "react-router-dom";
import BandShader from "../../components/site/BandShader";
import SiteNav from "../../components/site/SiteNav";
import "../../components/site/site.css";
import "./notfound.css";

const DISCORD_URL = "https://discord.gg/pgEEa8GJYV";

/**
 * One full-screen message, drawn as a TESC event flyer taped to a dark wall (the same flyer as EventFlyer.tsx
 * and the same wall as the homepage's past-event posters). It is used for two things:
 *  - any address the site does not have (the `*` route in App.tsx): "this page isn't here"
 *  - /discord (`discord`): it says Discord is opening, then sends the visitor to the invite link
 */
export default function NotFound({ discord = false }: { discord?: boolean }) {
  useEffect(() => {
    if (discord) window.location.href = DISCORD_URL;
  }, [discord]);

  return (
    <div className="tesc-site">
      <SiteNav />
      <main className="lost on-dark has-shader" id="top" tabIndex={-1}>
        <BandShader tone="dark" />
        <div className="lost-poster" aria-hidden="true">
          <div className="flyer">
            <div className="flyer-sheet">
              <p className="flyer-top">TESC presents</p>
              <p className="flyer-name">{discord ? "The TESC Discord" : "A page that isn't here"}</p>
              <p className="flyer-date">
                <b>{discord ? "Now" : "404"}</b>
              </p>
              <p className="flyer-when">{discord ? "Opening the invite" : "Location: unknown"}</p>
              <p className="flyer-mark">TESC</p>
            </div>
          </div>
        </div>
        <div className="lost-copy">
          {discord ? (
            <>
              <h1>Opening Discord…</h1>
              <p>If nothing happens in a few seconds, use the button.</p>
              <div className="btns">
                <a className="btn btn--white" href={DISCORD_URL}>
                  Open the TESC Discord
                </a>
                <Link className="btn btn--line-white" to="/">
                  Back to the homepage
                </Link>
              </div>
            </>
          ) : (
            <>
              <h1>Nothing is pinned here.</h1>
              <p>This address doesn't match a page on the TESC site. The link may be old or mistyped.</p>
              <div className="btns">
                <Link className="btn btn--white" to="/">
                  Back to the homepage
                </Link>
                <Link className="btn btn--line-white" to="/events">
                  See events
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
