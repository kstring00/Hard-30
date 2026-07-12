"use client";

import Link from "next/link";
import { useApp } from "@/lib/state";
import { todayIso, shortDate } from "@/lib/dates";
import {
  challengeStats,
  dayMacros,
  isPhotoDay,
  requiredHabits,
  workoutForDate,
} from "@/lib/challenge";
import HabitChecklist from "@/components/HabitChecklist";
import NetCarbMeter from "@/components/NetCarbMeter";

/**
 * Dashboard: Day X of 30, streak + completion, today's checklist,
 * today's workout, and today's macros at a glance.
 */
export default function Dashboard() {
  const { data } = useApp();
  const today = todayIso();
  const stats = challengeStats(data);
  const workout = workoutForDate(data.settings, today);
  const macros = dayMacros(data.foodLog, today);
  const record = data.days[today];
  const required = requiredHabits(data.settings, today);
  const doneCount = required.filter((h) => record?.habits[h]).length;
  const allDone = doneCount === required.length;
  const inChallenge = stats.currentDay >= 1 && !stats.challengeOver;

  return (
    <div className="space-y-4">
      {/* Hero */}
      <section className="card p-5 text-center">
        {stats.challengeOver ? (
          <>
            <p className="text-5xl font-black">🏆</p>
            <h1 className="text-2xl font-black mt-2">Challenge complete!</h1>
            <p className="text-muted text-sm mt-1">
              {stats.completeDays} of {stats.elapsedDays} days perfect (
              {stats.completionPct}%)
            </p>
          </>
        ) : stats.currentDay < 1 ? (
          <>
            <h1 className="text-2xl font-black">Starting soon</h1>
            <p className="text-muted text-sm mt-1">
              Day 1 is {shortDate(data.settings.startDate)}. Prep your kitchen. 🔪
            </p>
          </>
        ) : (
          <>
            <p className="text-xs font-bold uppercase tracking-widest text-muted">
              {shortDate(today)}
            </p>
            <h1 className="text-5xl font-black tracking-tight mt-1">
              Day {stats.currentDay}
              <span className="text-xl text-muted font-bold"> / 30</span>
            </h1>
            <div className="flex justify-center gap-6 mt-3 text-sm">
              <div>
                <p className="font-black text-xl">🔥 {stats.streak}</p>
                <p className="text-muted text-xs font-semibold">streak</p>
              </div>
              <div>
                <p className="font-black text-xl">{stats.completionPct}%</p>
                <p className="text-muted text-xs font-semibold">completion</p>
              </div>
              <div>
                <p className="font-black text-xl">
                  {doneCount}/{required.length}
                </p>
                <p className="text-muted text-xs font-semibold">today</p>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Photo day banner */}
      {inChallenge && isPhotoDay(data.settings, today) && (
        <Link
          href="/progress"
          className="card block p-4 !border-accent bg-accent-soft"
        >
          <p className="font-bold text-sm">
            📸 It&apos;s photo day — take this week&apos;s progress photo
          </p>
        </Link>
      )}

      {/* Today's checklist */}
      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-black text-lg">Non-negotiables</h2>
          {allDone && inChallenge && (
            <span className="text-xs font-black text-good bg-good-soft rounded-full px-2.5 py-1">
              DAY COMPLETE ✓
            </span>
          )}
        </div>
        <HabitChecklist date={today} />
      </section>

      {/* Today's workout */}
      <Link href="/workout" className="card block p-4">
        <h2 className="font-black text-lg mb-1">Today&apos;s workout</h2>
        {workout ? (
          <>
            <p className="font-bold text-accent">
              {workout.emoji} {workout.name}
            </p>
            <p className="text-muted text-xs mt-1">
              10 min elliptical warm-up · {workout.exercises.length} exercises ·
              cardio finisher
            </p>
          </>
        ) : (
          <p className="text-muted text-sm">
            😌 Rest day — recover, walk, hit your water.
          </p>
        )}
      </Link>

      {/* Today's macros */}
      <Link href="/food" className="card block p-4 space-y-3">
        <h2 className="font-black text-lg">Today&apos;s macros</h2>
        <NetCarbMeter netCarbs={macros.netCarbs} />
        <div className="flex gap-6 text-sm">
          <span>
            <b className="tabular-nums">{Math.round(macros.calories)}</b>{" "}
            <span className="text-muted">cal</span>
          </span>
          <span>
            <b className="tabular-nums">{Math.round(macros.protein)}g</b>{" "}
            <span className="text-muted">protein</span>
          </span>
          <span>
            <b className="tabular-nums">{Math.round(macros.fat)}g</b>{" "}
            <span className="text-muted">fat</span>
          </span>
        </div>
      </Link>
    </div>
  );
}
