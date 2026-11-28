import crypto from "node:crypto";

/** Generates a fresh random UUID v4 for client_event_id. */
export function newEventId(): string {
  return crypto.randomUUID();
}

/** Formats today + offsetDays as "YYYY-MM-DD" (the ISO form parsePromiseDate accepts). */
export function isoDateDaysFromNow(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
