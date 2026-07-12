import { CHALLENGE_DAYS } from "./types";

/**
 * Date helpers. All dates are handled as local-time ISO strings (yyyy-mm-dd)
 * so a "day" always means the user's calendar day, not UTC's.
 */

/** Format a Date as a local yyyy-mm-dd string. */
export function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parse a yyyy-mm-dd string as a local-time Date (midnight). */
export function fromIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function todayIso(): string {
  return toIso(new Date());
}

export function addDays(iso: string, days: number): string {
  const d = fromIso(iso);
  d.setDate(d.getDate() + days);
  return toIso(d);
}

/** 1-based challenge day number for a date, or null if outside the 30 days. */
export function dayNumber(startDate: string, iso: string): number | null {
  const diff = Math.round(
    (fromIso(iso).getTime() - fromIso(startDate).getTime()) / 86_400_000
  );
  const n = diff + 1;
  return n >= 1 && n <= CHALLENGE_DAYS ? n : null;
}

/** ISO date for a 1-based challenge day number. */
export function dateForDay(startDate: string, day: number): string {
  return addDays(startDate, day - 1);
}

/** Challenge week (1-5) for a 1-based day number. */
export function weekOfDay(day: number): number {
  return Math.floor((day - 1) / 7) + 1;
}

/** Weekday index 0=Sun..6=Sat for an ISO date. */
export function weekdayOf(iso: string): number {
  return fromIso(iso).getDay();
}

/** ISO date of the Monday of the week containing `iso` (for meal plans). */
export function mondayOf(iso: string): string {
  const d = fromIso(iso);
  const shift = (d.getDay() + 6) % 7; // Mon=0 .. Sun=6
  d.setDate(d.getDate() - shift);
  return toIso(d);
}

export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Short human date like "Jul 12". */
export function shortDate(iso: string): string {
  return fromIso(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}
