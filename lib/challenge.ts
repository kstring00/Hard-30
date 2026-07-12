import {
  AppData,
  DayRecord,
  FoodEntry,
  HabitKey,
  Macros,
  Settings,
  SplitDay,
  CHALLENGE_DAYS,
} from "./types";
import { SPLIT } from "./data/workouts";
import { dateForDay, dayNumber, fromIso, todayIso, weekdayOf } from "./dates";

/**
 * Pure derived logic for the challenge: which workout falls on which date,
 * which habits are required on a given day, day completion status,
 * streaks and completion percentage. No storage access — everything takes
 * data in and returns answers out, which keeps it easy to test and reuse.
 */

/**
 * The split rotates through training days and skips configured rest weekdays.
 * Returns the SplitDay for a date, or null if it's a rest day / out of range.
 */
export function workoutForDate(settings: Settings, iso: string): SplitDay | null {
  const day = dayNumber(settings.startDate, iso);
  if (day === null) return null;
  if (settings.restWeekdays.includes(weekdayOf(iso))) return null;

  // Count training days from challenge start up to (and including) this date.
  let trainingIndex = -1;
  for (let d = 1; d <= day; d++) {
    const date = dateForDay(settings.startDate, d);
    if (!settings.restWeekdays.includes(weekdayOf(date))) trainingIndex++;
  }
  return SPLIT[trainingIndex % SPLIT.length];
}

/** Weekly progress photo is due when the date lands on the configured weekday. */
export function isPhotoDay(settings: Settings, iso: string): boolean {
  return weekdayOf(iso) === settings.photoWeekday;
}

/** Human labels for each habit, resolving the two custom ones from settings. */
export function habitLabel(settings: Settings, key: HabitKey): string {
  switch (key) {
    case "keto": return "Keto compliant (<25g net carbs)";
    case "workout": return "Workout completed";
    case "water": return "2-2.5L water + electrolytes";
    case "reading": return "Read 10+ pages";
    case "selfControl": return settings.selfControlHabit || "Self-control habit";
    case "lovingOthers": return settings.lovingOthersHabit || "Loving-others habit";
    case "photo": return "Weekly progress photo";
  }
}

/** Habits that must be checked for `iso` to count as complete. */
export function requiredHabits(settings: Settings, iso: string): HabitKey[] {
  const habits: HabitKey[] = ["keto", "water", "reading", "selfControl", "lovingOthers"];
  // Workout only counts on training days; photo only on the weekly photo day.
  if (workoutForDate(settings, iso) !== null) habits.push("workout");
  if (isPhotoDay(settings, iso)) habits.push("photo");
  return habits;
}

export type DayStatus = "complete" | "incomplete" | "today" | "future";

/**
 * Status of a challenge day. Past days are complete/incomplete; today stays
 * "today" (still open) until every required habit is checked; future days
 * haven't happened yet.
 */
export function dayStatusFor(data: AppData, iso: string): DayStatus {
  const today = todayIso();
  const rec = data.days[iso];
  const done = requiredHabits(data.settings, iso).every((h) => rec?.habits[h]);
  if (iso > today) return "future";
  if (done) return "complete";
  return iso === today ? "today" : "incomplete";
}

export interface ChallengeStats {
  /** 1-based day number for today, clamped to 1..30 (0 if challenge hasn't started). */
  currentDay: number;
  /** Days that have fully elapsed (yesterday and back). */
  elapsedDays: number;
  completeDays: number;
  /** completeDays / elapsedDays as 0-100 (100 if nothing has elapsed yet). */
  completionPct: number;
  /** Consecutive complete days ending yesterday (or today if today is complete). */
  streak: number;
  challengeOver: boolean;
}

export function challengeStats(data: AppData): ChallengeStats {
  const { startDate } = data.settings;
  const today = todayIso();
  const diff = Math.round(
    (fromIso(today).getTime() - fromIso(startDate).getTime()) / 86_400_000
  );
  const currentDay = Math.min(Math.max(diff + 1, 0), CHALLENGE_DAYS);
  const challengeOver = diff + 1 > CHALLENGE_DAYS;

  let completeDays = 0;
  let elapsedDays = 0;
  for (let d = 1; d <= CHALLENGE_DAYS; d++) {
    const iso = dateForDay(startDate, d);
    if (iso >= today && !challengeOver) break;
    if (iso > today) break;
    if (iso === today && !challengeOver) break;
    elapsedDays++;
    if (dayStatusFor(data, iso) === "complete") completeDays++;
  }

  // Streak: walk backwards from today (counting today only if complete).
  let streak = 0;
  for (let d = Math.min(diff + 1, CHALLENGE_DAYS); d >= 1; d--) {
    const iso = dateForDay(startDate, d);
    const status = dayStatusFor(data, iso);
    if (status === "complete") streak++;
    else if (iso === today) continue; // today still open — don't break the streak
    else break;
  }

  return {
    currentDay,
    elapsedDays,
    completeDays,
    completionPct: elapsedDays === 0 ? 100 : Math.round((completeDays / elapsedDays) * 100),
    streak,
    challengeOver,
  };
}

/** Sum macros for a day's food log entries. */
export function dayMacros(foodLog: FoodEntry[], iso: string): Macros {
  return foodLog
    .filter((e) => e.date === iso)
    .reduce(
      (acc, e) => ({
        calories: acc.calories + e.calories * e.servings,
        fat: acc.fat + e.fat * e.servings,
        protein: acc.protein + e.protein * e.servings,
        netCarbs: acc.netCarbs + e.netCarbs * e.servings,
      }),
      { calories: 0, fat: 0, protein: 0, netCarbs: 0 }
    );
}

/** Empty day record factory. */
export function emptyDay(iso: string): DayRecord {
  return { date: iso, habits: {} };
}
