"use client";

import { useState } from "react";
import { useApp } from "@/lib/state";
import { todayIso } from "@/lib/dates";

/**
 * First-launch setup: pick the start date, the two custom habits,
 * the weekly photo day, and rest days. Everything is editable later
 * in Settings.
 */

const SELF_CONTROL_SUGGESTIONS = [
  "No phone for the first 30 minutes of the day",
  "No social media after 9pm",
  "Cold shower every morning",
  "No snacking after dinner",
];

const LOVING_SUGGESTIONS = [
  "One intentional text or call",
  "One genuine compliment in person",
  "Write one thank-you note",
  "Do one unrequested favor",
];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function SetupWizard() {
  const { updateSettings } = useApp();
  const [step, setStep] = useState(0);
  const [startDate, setStartDate] = useState(todayIso());
  const [selfControl, setSelfControl] = useState(SELF_CONTROL_SUGGESTIONS[0]);
  const [loving, setLoving] = useState(LOVING_SUGGESTIONS[0]);
  const [photoWeekday, setPhotoWeekday] = useState(1);
  const [restWeekdays, setRestWeekdays] = useState<number[]>([0]);

  const finish = () => {
    updateSettings({
      startDate,
      selfControlHabit: selfControl.trim() || SELF_CONTROL_SUGGESTIONS[0],
      lovingOthersHabit: loving.trim() || LOVING_SUGGESTIONS[0],
      photoWeekday,
      restWeekdays,
      setupComplete: true,
    });
  };

  const steps = [
    // Step 0 — welcome + start date
    <div key="date" className="space-y-4">
      <h1 className="text-4xl font-black tracking-tight">
        HARD<span className="text-accent">30</span>
      </h1>
      <p className="text-muted">
        30 days. Keto, gym, and daily non-negotiables. Miss one and the day goes
        red — but the challenge keeps going.
      </p>
      <label className="block font-bold">When does Day 1 start?</label>
      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        className="card w-full px-4 py-3 text-lg"
      />
    </div>,

    // Step 1 — self-control habit
    <div key="self" className="space-y-4">
      <h2 className="text-2xl font-black">Pick your self-control habit</h2>
      <p className="text-muted text-sm">
        One thing you&apos;ll deny yourself daily. Choose a suggestion or write your own.
      </p>
      {SELF_CONTROL_SUGGESTIONS.map((s) => (
        <button
          key={s}
          onClick={() => setSelfControl(s)}
          className={`card w-full px-4 py-3 text-left text-sm font-medium ${
            selfControl === s ? "!border-accent ring-1 ring-accent" : ""
          }`}
        >
          {s}
        </button>
      ))}
      <input
        value={selfControl}
        onChange={(e) => setSelfControl(e.target.value)}
        placeholder="Or write your own…"
        className="card w-full px-4 py-3"
      />
    </div>,

    // Step 2 — loving-others habit
    <div key="love" className="space-y-4">
      <h2 className="text-2xl font-black">Pick your loving-others habit</h2>
      <p className="text-muted text-sm">
        One intentional act of love per day.
      </p>
      {LOVING_SUGGESTIONS.map((s) => (
        <button
          key={s}
          onClick={() => setLoving(s)}
          className={`card w-full px-4 py-3 text-left text-sm font-medium ${
            loving === s ? "!border-accent ring-1 ring-accent" : ""
          }`}
        >
          {s}
        </button>
      ))}
      <input
        value={loving}
        onChange={(e) => setLoving(e.target.value)}
        placeholder="Or write your own…"
        className="card w-full px-4 py-3"
      />
    </div>,

    // Step 3 — photo day + rest days
    <div key="schedule" className="space-y-5">
      <div>
        <h2 className="text-2xl font-black">Weekly photo day</h2>
        <p className="text-muted text-sm mb-3">
          You&apos;ll be prompted for a progress photo on this day each week.
        </p>
        <div className="grid grid-cols-4 gap-2">
          {WEEKDAYS.map((d, i) => (
            <button
              key={d}
              onClick={() => setPhotoWeekday(i)}
              className={`card px-2 py-2 text-xs font-bold ${
                photoWeekday === i ? "!border-accent ring-1 ring-accent text-accent" : ""
              }`}
            >
              {d.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-black">Gym rest days</h2>
        <p className="text-muted text-sm mb-3">
          The 5-day split skips these days and picks up where it left off.
        </p>
        <div className="grid grid-cols-4 gap-2">
          {WEEKDAYS.map((d, i) => (
            <button
              key={d}
              onClick={() =>
                setRestWeekdays((r) =>
                  r.includes(i) ? r.filter((x) => x !== i) : [...r, i]
                )
              }
              className={`card px-2 py-2 text-xs font-bold ${
                restWeekdays.includes(i)
                  ? "!border-accent ring-1 ring-accent text-accent"
                  : ""
              }`}
            >
              {d.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>
    </div>,
  ];

  const last = step === steps.length - 1;

  return (
    <div className="min-h-dvh max-w-lg mx-auto flex flex-col px-6 py-10">
      <div className="flex gap-1.5 mb-8">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </div>

      <div className="flex-1">{steps[step]}</div>

      <div className="flex gap-3 mt-8">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="card px-6 py-3 font-bold"
          >
            Back
          </button>
        )}
        <button
          onClick={() => (last ? finish() : setStep(step + 1))}
          className="flex-1 bg-accent text-white rounded-2xl px-6 py-3 font-black text-lg active:scale-[0.98] transition-transform"
        >
          {last ? "Start the challenge 🔥" : "Next"}
        </button>
      </div>
    </div>
  );
}
