import { useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import EventPoster from "../../components/events/EventPoster";
import { BUTTON, CONTAINER, TEXT_LINK } from "../../components/ui";
import { PHOTOS, PHOTOS_SMALL } from "../../data/home";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useSlideshow } from "../../hooks/useSlideshow";
import type { SiteEvent } from "../../utils/events";

// The four letters of the wordmark, each with the word it stands for written under it.
const ACRONYM = [
  ["T", "Triton"],
  ["E", "Engineering"],
  ["S", "Student"],
  ["C", "Council"],
];

/** How long each photo stays before the next one fades in, in milliseconds. */
const PHOTO_TURN = 7000;

const PHOTO_CLASS = "absolute inset-0 h-full w-full object-cover";

// The entrance: each letter rises from under its line, one after another, then the rest fades up.
// It plays once, when the homepage first opens (after the intro screen, if that plays).
const LETTER_DELAY = ["", "[animation-delay:80ms]", "[animation-delay:160ms]", "[animation-delay:240ms]"];
const RISE_DELAY = ["[animation-delay:300ms]", "[animation-delay:400ms]", "[animation-delay:500ms]", "[animation-delay:600ms]", "[animation-delay:700ms]"];

// Where the two poster cards sit on the photo, and how they are tilted. They hang a little over its edges.
const POSTER_SPOT = [
  "-left-[3%] bottom-[7%] -rotate-[7deg] sm:-left-[5%]",
  "-right-[3%] top-[7%] rotate-[6deg] sm:-right-[4%]",
];

let entered = false; // the entrance has played: coming back to the homepage shows it at rest

/**
 * One of the two event posters on the hero photo: a tilted card with a paper frame, linking to the event on
 * the portal. Its "View event" label is always visible, so it reads as a link without pointing at it.
 * It straightens when pointed at. It does not move by itself.
 */
function PosterCard({ event, spot }: { event: SiteEvent; spot: string }) {
  return (
    <a
      href={event.link}
      className={`group absolute z-10 block w-[30%] max-w-[190px] rounded-md border-[4px] border-paper bg-paper transition-[rotate,scale] duration-300 ease-out-soft hover:z-20 hover:rotate-0 hover:scale-[1.04] focus-visible:rotate-0 active:scale-100 motion-reduce:transition-none sm:border-[6px] ${spot}`}
    >
      <EventPoster event={event} fetchPriority="low" />
      <span className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-1.5 text-[11px] font-bold leading-none text-navy sm:pt-2 sm:text-[13px]">
        <span className="truncate">{event.upcoming ? "Next event" : "View event"}</span>
        <Icon name="arrow" className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 sm:size-4" />
      </span>
    </a>
  );
}

/**
 * The top of the homepage: the big TESC wordmark (the page's h1), one sentence, the main buttons, and a
 * photo slideshow with up to two event posters on it. `posters` are the events to show there (none while
 * the events are still loading). `waiting` is true while the intro screen covers the page: the entrance starts
 * when it ends. `frameRef` is the photo's box, which the intro's window grows into.
 */
export default function Hero({ posters, waiting, frameRef }: { posters: SiteEvent[]; waiting: boolean; frameRef: RefObject<HTMLDivElement> }) {
  // phones get the 800px copies of the photos
  const small = useMediaQuery("(max-width: 640px)");
  // Only the first photo is in the page at the start; the hook downloads each later one in the background.
  const { current, previous } = useSlideshow(small ? PHOTOS_SMALL : PHOTOS, PHOTO_TURN);
  // `animate` is decided once, the first time the hero is drawn without the intro in front of it
  const [animate] = useState(() => !entered);
  if (!waiting) entered = true;

  /** The classes that make a part of the hero rise in. While the intro covers the page the part waits, hidden. */
  function rise(step: number) {
    if (!animate) return "";
    return waiting ? "opacity-0" : `animate-hero-rise motion-reduce:animate-none ${RISE_DELAY[step]}`;
  }
  /** The same for a letter of the wordmark, which rises from under its own line. */
  function letterRise(step: number) {
    if (!animate) return "";
    return waiting ? "translate-y-[105%]" : `animate-hero-letter motion-reduce:animate-none ${LETTER_DELAY[step]}`;
  }

  return (
    <section
      aria-label="Introduction"
      // from 1024px up the hero fills the first screen (the screen's height minus the 73px nav bar)
      className={`${CONTAINER} grid items-center gap-10 pb-14 pt-10 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-[clamp(40px,5vw,80px)] lg:py-12`}
    >
      <div className="flex flex-col items-start gap-7 lg:gap-8">
        <h1 aria-label="TESC, Triton Engineering Student Council" className="flex w-full justify-between gap-[clamp(10px,2vw,28px)] text-ink sm:w-auto sm:justify-start">
          {ACRONYM.map(([letter, word], i) => (
            <span aria-hidden="true" className="flex flex-col items-center" key={letter}>
              {/* the letter's own box hides it until it has risen into place */}
              <span className="block overflow-hidden pt-[.06em] font-display text-[24vw] font-bold leading-[.9] sm:text-[clamp(96px,13vw,196px)]">
                <span className={`block ${letterRise(i)}`}>{letter}</span>
              </span>
              <span className={`${rise(0)} mt-3 font-body text-[8.5px] font-bold uppercase leading-none tracking-[.14em] sm:mt-4 sm:text-[clamp(11px,.95vw,13px)] sm:tracking-[.2em]`}>
                {word}
              </span>
            </span>
          ))}
        </h1>

        <p className={`${rise(1)} max-w-[30ch] text-[clamp(19px,1.6vw,23px)] leading-[1.45] text-text`}>
          The council includes 50+ engineering student organizations at UC San Diego.
        </p>

        <div className={`${rise(2)} flex w-full flex-col gap-3 sm:w-auto sm:flex-row`}>
          <Link className={BUTTON.solid} to="/discord">
            Join the Discord <Icon name="arrow" className="size-[18px]" />
          </Link>
          <Link className={BUTTON.line} to="/events">
            Explore events
          </Link>
        </div>

        <Link className={`${rise(3)} ${TEXT_LINK}`} to="/council-members">
          See all member organizations
        </Link>
      </div>

      {/* The photo and, on top of it, the two poster cards (they hang over its edges, so they are outside its box). */}
      <div className="relative mx-[3%] sm:mx-[5%] lg:mx-0 lg:ml-[4%]">
        {/* The dark blue box is there before the photo arrives, and has the photo's shape, so nothing jumps. */}
        <div ref={frameRef} className="relative aspect-[4/3] overflow-hidden bg-navy-deep dark:brightness-[.85] lg:aspect-auto lg:h-[min(76svh,660px)] lg:min-h-[480px]">
          {/* While a new photo fades in, the one before it stays underneath. Never more than these two. */}
          {previous && <img key={previous} src={previous} alt="" width={1400} height={1050} decoding="async" className={PHOTO_CLASS} />}
          <img
            key={current}
            src={current}
            alt="TESC students at a council event"
            width={1400}
            height={1050}
            decoding="async"
            // The first photo is the biggest thing on the first screen, so it downloads before everything else.
            // (React 18 only knows this attribute in lowercase, which TypeScript does not, hence the spread.)
            {...{ fetchpriority: previous ? "auto" : "high" }}
            // only a photo that replaces another one fades in (opacity only); the very first one just appears
            className={`${PHOTO_CLASS} ${previous ? "transition-opacity duration-[1200ms] ease-in-out starting:opacity-0 motion-reduce:transition-none" : ""}`}
          />
        </div>
        {posters.slice(0, 2).map((event, i) => (
          <PosterCard key={event.id ?? event.link} event={event} spot={`${POSTER_SPOT[i]} ${rise(4)}`} />
        ))}
      </div>
    </section>
  );
}
