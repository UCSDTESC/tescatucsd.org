import { useRef } from "react";
import { PHOTOS, PHOTOS_SMALL } from "../../data/content";
import { useIntro } from "../../hooks/useIntro";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useSplitEvents } from "../../hooks/useSplitEvents";
import { hasPoster, orderEvents } from "../../utils/events";
import FundingBand from "./FundingBand";
import Hero from "./Hero";
import Intro from "./Intro";
import Mission from "./Mission";
import OrgPreview from "./OrgPreview";
import Partners from "./Partners";
import UpcomingEvents from "./UpcomingEvents";

/**
 * The homepage: the wordmark and a photo, the mission statement, then a short sample of each other page
 * (two events, some member organizations, the two funds), and the partner companies.
 * Each sample has a button to the page with everything.
 */
export default function Home() {
  // The events are loaded once here and shared by the hero (its two poster cards) and the events section.
  const { upcomingEvents, pastEvents, loading, failed } = useSplitEvents();
  const events = orderEvents(upcomingEvents, pastEvents);
  // the two poster cards on the hero photo: the soonest events that have a poster (upcoming ones come first in the list)
  const heroPosters = events.filter((event) => hasPoster(event.image)).slice(0, 2);

  // the intro screen (once per browser tab): its window of pictures grows into the hero photo's box
  const introScreen = useRef<HTMLDivElement>(null);
  const photoFrame = useRef<HTMLDivElement>(null);
  const introPlaying = useIntro(introScreen, photoFrame);
  const small = useMediaQuery("(max-width: 640px)"); // phones use the 800px copies of the photos

  return (
    <>
      {introPlaying && <Intro screenRef={introScreen} lastPicture={(small ? PHOTOS_SMALL : PHOTOS)[0]} />}
      <Hero posters={heroPosters} waiting={introPlaying} frameRef={photoFrame} />
      <Mission />
      <UpcomingEvents events={events} loading={loading} failed={failed} />
      <OrgPreview />
      <FundingBand />
      <Partners />
    </>
  );
}
