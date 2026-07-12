"use client";

import { useApp } from "@/lib/state";
import { dateForDay, todayIso, weekdayOf, WEEKDAY_LABELS } from "@/lib/dates";
import {
  dayStatusFor,
  habitLabel,
  isPhotoDay,
  requiredHabits,
  workoutForDate,
} from "@/lib/challenge";
import { CHALLENGE_DAYS, HabitKey } from "@/lib/types";

/**
 * The paper habit-tracker grid: each challenge week is a section,
 * days are columns, habits are rows of tappable checkboxes.
 * Green header = day complete, red = a miss, orange ring = today.
 */

const ROWS: { key: HabitKey; short: string }[] = [
  { key: "keto", short: "Keto" },
  { key: "workout", short: "Gym" },
  { key: "water", short: "Water" },
  { key: "reading", short: "Read" },
  { key: "selfControl", short: "Self" },
  { key: "lovingOthers", short: "Love" },
  { key: "photo", short: "Photo" },
];

export default function GridPage() {
  const { data, toggleHabit } = useApp();
  const { settings } = data;
  const today = todayIso();

  // Chunk days 1..30 into weeks of 7.
  const weeks: number[][] = [];
  for (let d = 1; d <= CHALLENGE_DAYS; d += 7) {
    weeks.push(
      Array.from({ length: Math.min(7, CHALLENGE_DAYS - d + 1) }, (_, i) => d + i)
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4 text-xs font-semibold text-muted">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-good inline-block" /> complete
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-bad inline-block" /> missed
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm border-2 border-accent inline-block" /> today
        </span>
      </div>

      {weeks.map((days, wi) => (
        <section key={wi} className="card p-3 overflow-x-auto">
          <h2 className="font-black text-sm uppercase tracking-widest text-muted mb-2 px-1">
            Week {wi + 1}
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="w-14" />
                {days.map((d) => {
                  const iso = dateForDay(settings.startDate, d);
                  const status = dayStatusFor(data, iso);
                  const headBg =
                    status === "complete"
                      ? "bg-good text-white"
                      : status === "incomplete"
                        ? "bg-bad text-white"
                        : "bg-line/60";
                  return (
                    <th key={d} className="pb-1.5 px-0.5">
                      <div
                        className={`rounded-lg py-1 text-center ${headBg} ${
                          iso === today ? "ring-2 ring-accent" : ""
                        }`}
                      >
                        <div className="text-[9px] font-bold uppercase opacity-80">
                          {WEEKDAY_LABELS[weekdayOf(iso)]}
                        </div>
                        <div className="text-sm font-black leading-none">{d}</div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(({ key, short }) => (
                <tr key={key} className="border-t border-line/60">
                  <td
                    className="text-[11px] font-bold text-muted pr-1 py-1"
                    title={habitLabel(settings, key)}
                  >
                    {short}
                  </td>
                  {days.map((d) => {
                    const iso = dateForDay(settings.startDate, d);
                    const applies =
                      key === "workout"
                        ? workoutForDate(settings, iso) !== null
                        : key === "photo"
                          ? isPhotoDay(settings, iso)
                          : requiredHabits(settings, iso).includes(key);
                    const checked = !!data.days[iso]?.habits[key];
                    const future = iso > today;
                    return (
                      <td key={d} className="text-center py-0.5">
                        {applies ? (
                          <button
                            type="button"
                            aria-label={`${short}, day ${d}`}
                            disabled={future}
                            onClick={() => toggleHabit(iso, key)}
                            className={`w-7 h-7 rounded-md border-2 inline-flex items-center justify-center transition-colors
                              ${checked ? "bg-good border-good check-anim" : "border-line"}
                              ${future ? "opacity-30" : "active:scale-90"}`}
                          >
                            {checked && (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <path
                                  d="M4 12.5L9.5 18L20 6.5"
                                  stroke="white"
                                  strokeWidth="4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </button>
                        ) : (
                          <span className="text-line select-none">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <p className="text-xs text-muted px-1">
        “—” = not required that day (rest day / not photo day). A red day means
        something was missed, but the challenge keeps going — protect the streak.
      </p>
    </div>
  );
}
