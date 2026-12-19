export const body = { fontFamily: "'Inter', sans-serif" };
export const heading = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

export const EASE = [0.4, 0, 0.2, 1];
export const TRANSITION = { duration: 0.3, ease: EASE };

export const stripCode = (s) => String(s ?? "").replace(/\s*\([^)]*\)/g, "");
export const monthYear = (d) =>
  d instanceof Date ? d.toLocaleDateString("en-US", { month: "long", year: "numeric" }) : d;

/* Anything clicked inside these belongs to the search card (calendars, pickers, suggestions),
   even when it is rendered in a portal outside the wrapper. */
export const POPUP_SELECTOR = '[role="dialog"], [role="listbox"], [data-search-popup]';

export const SEARCH_SUMMARIES = [
  {
    from: "New York",
    to: "Paris",
    date: "2026-12-20",
    travellers: "2 Travellers",
    cabin: "Economy",
  },
  {
    from: "London",
    to: "Tokyo",
    date: "2027-01-15",
    travellers: "1 Traveller",
    cabin: "Business",
  },
  {
    from: "Singapore",
    to: "Sydney",
    date: "2027-02-08",
    travellers: "3 Travellers",
    cabin: "Premium Economy",
  },
  {
    from: "Los Angeles",
    to: "Seoul",
    date: "2027-03-12",
    travellers: "2 Travellers",
    cabin: "Economy",
  },
  {
    from: "Bangkok",
    to: "Dubai",
    date: "2027-04-05",
    travellers: "4 Travellers",
    cabin: "Business",
  },
  {
    from: "Phnom Penh",
    to: "Singapore",
    date: "2027-05-18",
    travellers: "2 Travellers",
    cabin: "Economy",
  },
  {
    from: "Siem Reap",
    to: "Ho Chi Minh City",
    date: "2027-06-09",
    travellers: "1 Traveller",
    cabin: "Economy",
  },
  {
    from: "Hong Kong",
    to: "Bali",
    date: "2027-07-21",
    travellers: "2 Travellers",
    cabin: "Premium Economy",
  },
  {
    from: "Toronto",
    to: "Rome",
    date: "2027-08-14",
    travellers: "2 Travellers",
    cabin: "Business",
  },
  {
    from: "San Francisco",
    to: "Barcelona",
    date: "2027-09-30",
    travellers: "5 Travellers",
    cabin: "Economy",
  },
  {
    from: "Berlin",
    to: "Athens",
    date: "2027-10-10",
    travellers: "2 Travellers",
    cabin: "Economy",
  },
  {
    from: "Kuala Lumpur",
    to: "Osaka",
    date: "2027-11-22",
    travellers: "3 Travellers",
    cabin: "Business",
  },
];