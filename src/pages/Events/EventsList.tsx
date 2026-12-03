import { useEffect, useState } from "react";

export interface Event {
  id?: string | number;
  name: string;
  date: string;
  location: string;
  tags: string[];
  image: string;
  link: string;
  orgs: string;
}

// The events live in the TESC portal's database (Supabase). Its REST address and public key come from .env.
// One plain request reads them, so the site does not download the whole Supabase library for it.
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
const SUPABASE_KEY = (import.meta.env.VITE_SUPABASE_API_KEY ?? "").trim();
const PORTAL_EVENT_URL = "https://portal.tescatucsd.org/bulletin/";
// "name:title" reads the portal's `title` column under the name `name`; orgs!inner(name) adds the host org's name
const COLUMNS = "id,name:title,date:start_date,location:location_str,tags,image:poster,orgs!inner(name)";

type Row = {
  id: string | number;
  name: string;
  date: string;
  location: string;
  tags: unknown;
  image: string;
  orgs: { name: string } | { name: string }[] | null;
};

async function fetchEvents(signal: AbortSignal): Promise<Event[]> {
  if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("VITE_SUPABASE_URL or VITE_SUPABASE_API_KEY is missing from .env");
  const query = new URLSearchParams({ select: COLUMNS, deleted: "eq.false" });
  const response = await fetch(`${SUPABASE_URL}/rest/v1/events?${query}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    signal,
  });
  if (!response.ok) throw new Error(`The portal answered ${response.status}`);
  const rows: Row[] = await response.json();
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    date: row.date,
    location: row.location,
    tags: Array.isArray(row.tags) ? row.tags : [],
    image: row.image,
    link: PORTAL_EVENT_URL + row.id,
    orgs: Array.isArray(row.orgs) ? row.orgs.map((o) => o.name).join(", ") : (row.orgs?.name ?? ""),
  }));
}

/** TESC's own events from the portal, newest first, split into upcoming and past. */
export function useSplitEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  // true until the first answer (or error) comes back from the portal
  const [loading, setLoading] = useState(true);
  // true when the portal could not be reached, so the page can say so instead of showing nothing
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    fetchEvents(request.signal)
      .then((all) => {
        const time = (e: Event) => new Date(e.date).getTime();
        setEvents(all.filter((e) => e.orgs === "TESC").sort((a, b) => time(b) - time(a)));
        setLoading(false);
      })
      .catch((error) => {
        if (request.signal.aborted) return; // the page was closed before the answer came
        console.error("Could not load the events:", error);
        setFailed(true);
        setLoading(false);
      });
    return () => request.abort();
  }, []);

  const now = new Date();
  return {
    upcomingEvents: events.filter((e) => new Date(e.date) >= now),
    pastEvents: events.filter((e) => new Date(e.date) < now),
    loading,
    failed,
  };
}
