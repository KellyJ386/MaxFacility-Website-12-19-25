/**
 * Demo booking: after the demo form is sent, the visitor picks a time on
 * Kelly's HubSpot scheduling page. HubSpot is connected to the
 * kelly@maxfacility.com Google Calendar, so a booking creates the calendar
 * event (with a Google Meet link) and the HubSpot contact by itself.
 */
export const DEMO_MEETING_URL = "https://meetings-na2.hubspot.com/kelly11";

/** Where a demo request came from, e.g. "rinkreports" from ?from=rinkreports. */
export function demoSource(search: string): string {
  const from = new URLSearchParams(search).get("from") ?? "";
  const clean = from.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);
  return clean || "maxfacility";
}

/**
 * The scheduling page in embed mode, with the name and email the visitor
 * already typed, so they don't type them twice. HubSpot ignores parameters it
 * does not recognise, so a missing prefill only means retyping.
 */
export function demoMeetingEmbedUrl(name: string, email: string): string {
  const url = new URL(DEMO_MEETING_URL);
  url.searchParams.set("embed", "true");
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length > 0) url.searchParams.set("firstName", parts[0]);
  if (parts.length > 1) url.searchParams.set("lastName", parts.slice(1).join(" "));
  if (email.trim()) url.searchParams.set("email", email.trim());
  return url.toString();
}
