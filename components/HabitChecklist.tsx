"use client";

import Checkbox from "./Checkbox";
import { useApp } from "@/lib/state";
import { habitLabel, requiredHabits } from "@/lib/challenge";

/**
 * The daily non-negotiables list for one date, with animated checkboxes.
 * Only habits actually required that day are shown (workout hides on rest
 * days, photo only appears on the weekly photo day).
 */
export default function HabitChecklist({ date }: { date: string }) {
  const { data, toggleHabit } = useApp();
  const record = data.days[date];
  const required = requiredHabits(data.settings, date);

  return (
    <ul className="space-y-1">
      {required.map((key) => {
        const checked = !!record?.habits[key];
        return (
          <li key={key}>
            {/* div, not button: Checkbox is a button and buttons can't nest */}
            <div
              onClick={() => toggleHabit(date, key)}
              className="w-full flex items-center gap-3 px-2 py-2.5 rounded-xl active:bg-line/40 transition-colors text-left cursor-pointer"
            >
              <Checkbox
                checked={checked}
                onToggle={() => toggleHabit(date, key)}
                label={habitLabel(data.settings, key)}
              />
              <span
                className={`text-sm font-medium transition-all ${
                  checked ? "line-through text-muted" : ""
                }`}
              >
                {habitLabel(data.settings, key)}
                {key === "photo" && (
                  <span className="ml-1 text-xs text-accent font-bold">📸 weekly</span>
                )}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
