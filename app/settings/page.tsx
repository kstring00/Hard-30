"use client";

import { useState } from "react";
import { useApp } from "@/lib/state";
import { WEEKDAY_LABELS } from "@/lib/dates";

/**
 * Settings: theme + sound, edit the custom habits, photo day,
 * rest days, start date, and the (dangerous) full reset.
 */
export default function SettingsPage() {
  const { data, updateSettings, resetAll } = useApp();
  const s = data.settings;
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">Settings</h1>

      {/* Appearance */}
      <section className="card p-4 space-y-3">
        <h2 className="font-black">Appearance</h2>
        <div className="flex gap-2">
          {(["light", "system", "dark"] as const).map((t) => (
            <button
              key={t}
              onClick={() => updateSettings({ theme: t })}
              className={`card flex-1 py-2 text-sm font-bold capitalize ${
                s.theme === t ? "!border-accent text-accent" : ""
              }`}
            >
              {t === "light" ? "☀️" : t === "dark" ? "🌙" : "⚙️"} {t}
            </button>
          ))}
        </div>
        <label className="flex items-center justify-between py-1">
          <span className="text-sm font-medium">Checkbox sound</span>
          <button
            role="switch"
            aria-checked={s.soundOn}
            onClick={() => updateSettings({ soundOn: !s.soundOn })}
            className={`w-12 h-7 rounded-full transition-colors relative ${
              s.soundOn ? "bg-accent" : "bg-line"
            }`}
          >
            <span
              className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all ${
                s.soundOn ? "left-6" : "left-1"
              }`}
            />
          </button>
        </label>
      </section>

      {/* Challenge */}
      <section className="card p-4 space-y-3">
        <h2 className="font-black">Challenge</h2>
        <label className="block">
          <span className="text-xs font-bold text-muted">Start date</span>
          <input
            type="date"
            value={s.startDate}
            onChange={(e) => updateSettings({ startDate: e.target.value })}
            className="card w-full px-3 py-2 text-sm mt-0.5"
          />
        </label>
        <label className="block">
          <span className="text-xs font-bold text-muted">Self-control habit</span>
          <input
            value={s.selfControlHabit}
            onChange={(e) => updateSettings({ selfControlHabit: e.target.value })}
            className="card w-full px-3 py-2 text-sm mt-0.5"
          />
        </label>
        <label className="block">
          <span className="text-xs font-bold text-muted">Loving-others habit</span>
          <input
            value={s.lovingOthersHabit}
            onChange={(e) => updateSettings({ lovingOthersHabit: e.target.value })}
            className="card w-full px-3 py-2 text-sm mt-0.5"
          />
        </label>
      </section>

      {/* Schedule */}
      <section className="card p-4 space-y-4">
        <div>
          <h2 className="font-black mb-2">Photo day</h2>
          <div className="grid grid-cols-7 gap-1">
            {WEEKDAY_LABELS.map((d, i) => (
              <button
                key={d}
                onClick={() => updateSettings({ photoWeekday: i })}
                className={`card py-1.5 text-[11px] font-bold ${
                  s.photoWeekday === i ? "!border-accent text-accent" : ""
                }`}
              >
                {d[0]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-black mb-1">Gym rest days</h2>
          <p className="text-xs text-muted mb-2">
            The 5-day split skips these and resumes where it left off.
          </p>
          <div className="grid grid-cols-7 gap-1">
            {WEEKDAY_LABELS.map((d, i) => (
              <button
                key={d}
                onClick={() =>
                  updateSettings({
                    restWeekdays: s.restWeekdays.includes(i)
                      ? s.restWeekdays.filter((x) => x !== i)
                      : [...s.restWeekdays, i],
                  })
                }
                className={`card py-1.5 text-[11px] font-bold ${
                  s.restWeekdays.includes(i) ? "!border-accent text-accent" : ""
                }`}
              >
                {d[0]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section className="card p-4 !border-bad/40">
        <h2 className="font-black text-bad mb-2">Danger zone</h2>
        {confirmReset ? (
          <div className="space-y-2">
            <p className="text-sm">
              This wipes everything: habits, workouts, food, weights, photos.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                }}
                className="flex-1 bg-bad text-white rounded-xl py-2.5 font-bold text-sm"
              >
                Yes, erase it all
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 card py-2.5 font-bold text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="text-sm font-bold text-bad"
          >
            Reset all data…
          </button>
        )}
      </section>

      <p className="text-xs text-muted text-center pb-2">
        All data lives on this device (localStorage + IndexedDB). Nothing is
        uploaded anywhere.
      </p>
    </div>
  );
}
