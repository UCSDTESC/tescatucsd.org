import { useEffect, useState } from "react";
import { splitAndOrderEvents, type RawEvent } from "../utils/events";

// The events live in the TESC portal's database (Supabase). Its REST address and public key come from .env.
// One plain request reads them, so the site does not download the whole Supabase library for it.
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_API_KEY ?? "").trim();
const PORTAL_EVENT_URL = "https://portal.tescatucsd.org/bulletin/";
// "name:title" reads the portal's `title` column under the name `name`; orgs!inner(name) adds the host org's name
const COLUMNS = "id,name:title,date:start_date,location:location_str,image:poster,orgs!inner(name)";

type Row = {
  id: string | number;
  name: string;
  date: string;
  location: string;
  image: string;
  orgs: { name: string } | { name: string }[] | null;
};

// Keep the fetched list in memory for this visit so switching between Home and Events is instant.
let cachedEvents: RawEvent[] | null = null;
let pendingRequest: Promise<RawEvent[]> | null = null;

function isTescOnly(orgs: Row["orgs"]) {
  const host = Array.isArray(orgs) ? orgs.map((o) => o.name).join(", ") : (orgs?.name ?? "");
  return host === "TESC";
}

async function fetchEvents(): Promise<RawEvent[]> {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("VITE_SUPABASE_URL or VITE_SUPABASE_API_KEY is missing from .env");
  const query = new URLSearchParams({ select: COLUMNS, deleted: "eq.false", "orgs.name": "eq.TESC" });
  const response = await fetch(`${SUPABASE_URL}/rest/v1/events?${query}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
  });
  if (!response.ok) throw new Error(`The portal answered ${response.status}`);
  const rows: Row[] = await response.json();
  return rows.filter((row) => isTescOnly(row.orgs)).map((row) => ({
    id: row.id,
    name: row.name,
    date: row.date,
    location: row.location,
    image: row.image,
    link: PORTAL_EVENT_URL + row.id,
  }));
}

function loadEvents(): Promise<RawEvent[]> {
  if (cachedEvents) return Promise.resolve(cachedEvents);
  if (!pendingRequest) {
    pendingRequest = fetchEvents()
      .then((list) => {
        cachedEvents = list;
        return list;
      })
      .finally(() => {
        pendingRequest = null;
      });
  }
  return pendingRequest;
}

/** TESC's own events from the portal: upcoming (soonest first), past (newest first), and all (upcoming then past). */
export function useSplitEvents() {
  const [events, setEvents] = useState<RawEvent[]>(() => cachedEvents ?? []);
  // true until the first answer (or error) comes back from the portal
  const [loading, setLoading] = useState(() => cachedEvents === null);
  // true when the portal could not be reached, so the page can say so instead of showing nothing
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (cachedEvents) return;
    let active = true;
    loadEvents()
      .then((list) => {
        if (!active) return;
        setEvents(list);
        setLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        console.error("Could not load the events:", error);
        setFailed(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const { upcoming, past, all } = splitAndOrderEvents(events);
  return { upcoming, past, all, loading, failed };
}
