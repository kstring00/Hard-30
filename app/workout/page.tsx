"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/lib/state";
import { todayIso } from "@/lib/dates";
import { workoutForDate } from "@/lib/challenge";
import { SPLIT, WARMUP, getSplitDay } from "@/lib/data/workouts";
import {
  ExerciseLog,
  ExerciseTemplate,
  SetLog,
  WorkoutSession,
} from "@/lib/types";
import Checkbox from "@/components/Checkbox";

/**
 * Gym day: log sets/reps/weight for today's split day, with last
 * session's numbers next to each exercise for progressive overload.
 * Warm-up and cardio finisher are baked into every session.
 */
export default function WorkoutPage() {
  const { data, saveWorkout, toggleHabit } = useApp();
  const today = todayIso();
  const scheduled = workoutForDate(data.settings, today);

  // Default to the scheduled day, but let the user log any split day
  // (life happens — swap days without breaking the rotation view).
  const [overrideId, setOverrideId] = useState<string | null>(null);
  const splitDay = overrideId ? getSplitDay(overrideId) : (scheduled ?? undefined);

  const session: WorkoutSession = useMemo(() => {
    const existing = data.workouts[today];
    if (existing && splitDay && existing.splitDayId === splitDay.id) return existing;
    return {
      date: today,
      splitDayId: splitDay?.id ?? "",
      warmupDone: false,
      finisherDone: false,
      exercises: [],
    };
  }, [data.workouts, today, splitDay]);

  /** Most recent previous session of this split day, for "last time" hints. */
  const lastSession = useMemo(() => {
    if (!splitDay) return null;
    return (
      Object.values(data.workouts)
        .filter((w) => w.splitDayId === splitDay.id && w.date < today)
        .sort((a, b) => b.date.localeCompare(a.date))[0] ?? null
    );
  }, [data.workouts, splitDay, today]);

  if (!splitDay) {
    return (
      <div className="space-y-4">
        <section className="card p-6 text-center">
          <p className="text-4xl">😌</p>
          <h1 className="text-xl font-black mt-2">Rest day</h1>
          <p className="text-muted text-sm mt-1">
            The split picks back up tomorrow. Walk, stretch, hydrate.
          </p>
        </section>
        <SplitPicker current={null} onPick={setOverrideId} label="Train anyway? Pick a day:" />
      </div>
    );
  }

  const getLog = (exId: string): ExerciseLog | undefined =>
    session.exercises.find((e) => e.exerciseId === exId);

  const updateSets = (exId: string, sets: SetLog[]) => {
    const others = session.exercises.filter((e) => e.exerciseId !== exId);
    saveWorkout({
      ...session,
      exercises: [...others, { exerciseId: exId, sets }],
    });
  };

  const loggedAnything =
    session.warmupDone ||
    session.finisherDone ||
    session.exercises.some((e) => e.sets.length > 0);

  const workoutHabitChecked = !!data.days[today]?.habits.workout;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black">
          {splitDay.emoji} {splitDay.name}
        </h1>
        {scheduled && splitDay.id !== scheduled.id && (
          <button
            onClick={() => setOverrideId(null)}
            className="text-xs font-bold text-accent"
          >
            ← back to scheduled
          </button>
        )}
      </div>

      {/* Warm-up */}
      <section className="card p-4 flex items-center gap-3">
        <Checkbox
          checked={session.warmupDone}
          onToggle={() => saveWorkout({ ...session, warmupDone: !session.warmupDone })}
          label="Warm-up done"
        />
        <div>
          <p className="font-bold text-sm">Warm-up</p>
          <p className="text-muted text-xs">{WARMUP}</p>
        </div>
      </section>

      {/* Exercises */}
      {splitDay.exercises.map((ex) => (
        <ExerciseCard
          key={ex.id}
          exercise={ex}
          log={getLog(ex.id)}
          lastLog={lastSession?.exercises.find((e) => e.exerciseId === ex.id)}
          lastDate={lastSession?.date}
          onChange={(sets) => updateSets(ex.id, sets)}
        />
      ))}

      {/* Finisher */}
      <section className="card p-4">
        <div className="flex items-center gap-3 mb-2">
          <Checkbox
            checked={session.finisherDone}
            onToggle={() =>
              saveWorkout({ ...session, finisherDone: !session.finisherDone })
            }
            label="Cardio finisher done"
          />
          <p className="font-bold text-sm">Cardio finisher (pick one)</p>
        </div>
        <ul className="text-xs text-muted space-y-1 pl-1">
          {splitDay.finishers.map((f) => (
            <li key={f}>• {f}</li>
          ))}
        </ul>
      </section>

      {/* Mark day's workout habit */}
      <button
        onClick={() => toggleHabit(today, "workout")}
        disabled={!loggedAnything && !workoutHabitChecked}
        className={`w-full rounded-2xl px-6 py-4 font-black text-lg transition-all active:scale-[0.98]
          ${
            workoutHabitChecked
              ? "bg-good text-white"
              : loggedAnything
                ? "bg-accent text-white"
                : "bg-line text-muted"
          }`}
      >
        {workoutHabitChecked ? "Workout complete ✓" : "Mark workout complete"}
      </button>

      <SplitPicker current={splitDay.id} onPick={setOverrideId} label="Log a different day:" />
    </div>
  );
}

/** Chips to switch which split day is being viewed/logged. */
function SplitPicker({
  current,
  onPick,
  label,
}: {
  current: string | null;
  onPick: (id: string) => void;
  label: string;
}) {
  return (
    <div>
      <p className="text-xs font-bold text-muted mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {SPLIT.map((d) => (
          <button
            key={d.id}
            onClick={() => onPick(d.id)}
            className={`card px-3 py-1.5 text-xs font-bold ${
              current === d.id ? "!border-accent text-accent" : ""
            }`}
          >
            {d.emoji} {d.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/** One exercise: target, last-session hint, and editable set rows. */
function ExerciseCard({
  exercise,
  log,
  lastLog,
  lastDate,
  onChange,
}: {
  exercise: ExerciseTemplate;
  log?: ExerciseLog;
  lastLog?: ExerciseLog;
  lastDate?: string;
  onChange: (sets: SetLog[]) => void;
}) {
  const sets = log?.sets ?? [];

  const setField = (i: number, field: keyof SetLog, value: number) => {
    const next = sets.map((s, j) => (j === i ? { ...s, [field]: value } : s));
    onChange(next);
  };

  const addSet = () => {
    // Prefill from the previous set this session, else last session's first set.
    const prev = sets[sets.length - 1] ?? lastLog?.sets[sets.length] ?? lastLog?.sets[0];
    onChange([...sets, { weight: prev?.weight ?? 0, reps: prev?.reps ?? 0 }]);
  };

  return (
    <section className="card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold leading-tight">{exercise.name}</h3>
          <p className="text-xs text-muted mt-0.5">
            {exercise.equipment} · {exercise.targetSets} × {exercise.targetReps}
          </p>
        </div>
        {lastLog && lastLog.sets.length > 0 && (
          <div className="text-right shrink-0">
            <p className="text-[10px] font-bold uppercase text-muted">last time</p>
            <p className="text-xs font-semibold tabular-nums">
              {lastLog.sets.map((s) => `${s.weight}×${s.reps}`).join(", ")}
            </p>
            {lastDate && <p className="text-[10px] text-muted">{lastDate}</p>}
          </div>
        )}
      </div>

      {sets.length > 0 && (
        <div className="mt-3 space-y-1.5">
          {sets.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-xs font-black text-muted w-8">#{i + 1}</span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                value={s.weight || ""}
                placeholder="lbs"
                onChange={(e) => setField(i, "weight", Number(e.target.value))}
                className="card w-20 px-2 py-1.5 text-sm text-center tabular-nums"
              />
              <span className="text-muted text-xs">lb ×</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={s.reps || ""}
                placeholder="reps"
                onChange={(e) => setField(i, "reps", Number(e.target.value))}
                className="card w-16 px-2 py-1.5 text-sm text-center tabular-nums"
              />
              <span className="text-muted text-xs">reps</span>
              <button
                aria-label={`Remove set ${i + 1}`}
                onClick={() => onChange(sets.filter((_, j) => j !== i))}
                className="ml-auto text-muted text-lg px-2"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={addSet}
        className="mt-3 text-sm font-bold text-accent active:opacity-70"
      >
        + Add set
      </button>
    </section>
  );
}
