"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/state";
import { photoStore } from "@/lib/storage";
import { shortDate, todayIso, weekOfDay } from "@/lib/dates";
import { challengeStats, isPhotoDay } from "@/lib/challenge";
import WeightChart from "@/components/WeightChart";

/**
 * Progress: weight log with a 30-day line chart, weekly progress photos
 * side-by-side (blobs live in IndexedDB), and optional body measurements.
 */
export default function ProgressPage() {
  const { data } = useApp();
  return (
    <div className="space-y-4">
      <WeightSection />
      <PhotoSection />
      <MeasurementSection />
      {data.weights.length > 1 && <ChangeSummary />}
    </div>
  );
}

// ---------- Weight ----------

function WeightSection() {
  const { data, addWeight } = useApp();
  const [value, setValue] = useState("");

  const save = () => {
    const w = parseFloat(value);
    if (!w || w <= 0) return;
    addWeight({ date: todayIso(), weight: w });
    setValue("");
  };

  return (
    <section className="card p-4 space-y-3">
      <h2 className="font-black text-lg">Weight</h2>
      <WeightChart entries={data.weights} />
      <div className="flex gap-2">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          placeholder="Today's weight (lb)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && save()}
          className="card flex-1 px-3 py-2.5 text-sm"
        />
        <button
          onClick={save}
          disabled={!parseFloat(value)}
          className="bg-accent text-white rounded-xl px-5 font-bold text-sm disabled:opacity-40"
        >
          Log
        </button>
      </div>
      {data.weights.length > 0 && (
        <details>
          <summary className="text-xs font-bold text-muted cursor-pointer">
            All entries ({data.weights.length})
          </summary>
          <ul className="mt-2 text-sm divide-y divide-line/60">
            {[...data.weights].reverse().map((w) => (
              <li key={w.date} className="py-1.5 flex justify-between tabular-nums">
                <span className="text-muted">{shortDate(w.date)}</span>
                <b>{w.weight} lb</b>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

// ---------- Photos ----------

function PhotoSection() {
  const { data, savePhoto, deletePhoto } = useApp();
  const [urls, setUrls] = useState<Record<number, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);
  const today = todayIso();
  const stats = challengeStats(data);
  const currentWeek = stats.currentDay >= 1 ? weekOfDay(stats.currentDay) : 1;
  const photoDue = isPhotoDay(data.settings, today) && !data.photos.some((p) => p.week === currentWeek);

  // Load blobs from IndexedDB into object URLs whenever the photo list changes.
  useEffect(() => {
    let cancelled = false;
    const created: string[] = [];
    (async () => {
      const next: Record<number, string> = {};
      for (const meta of data.photos) {
        const blob = await photoStore.get(meta.week);
        if (blob) {
          const url = URL.createObjectURL(blob);
          created.push(url);
          next[meta.week] = url;
        }
      }
      if (!cancelled) setUrls(next);
      else created.forEach((u) => URL.revokeObjectURL(u));
    })();
    return () => {
      cancelled = true;
      created.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [data.photos]);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    await savePhoto({ week: currentWeek, date: today }, file);
  };

  return (
    <section className="card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-black text-lg">Progress photos</h2>
        <span className="text-xs text-muted font-semibold">week {currentWeek}</span>
      </div>

      {photoDue && (
        <p className="text-xs font-bold text-accent bg-accent-soft rounded-lg px-3 py-2">
          📸 Photo day! Capture week {currentWeek} below.
        </p>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      <button
        onClick={() => fileRef.current?.click()}
        className="w-full bg-accent text-white rounded-xl py-2.5 font-bold text-sm"
      >
        {data.photos.some((p) => p.week === currentWeek)
          ? `Retake week ${currentWeek} photo`
          : `Take week ${currentWeek} photo`}
      </button>

      {data.photos.length > 0 ? (
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {data.photos.map((p) => (
            <figure key={p.week} className="shrink-0 w-32">
              {urls[p.week] ? (
                // eslint-disable-next-line @next/next/no-img-element -- blob URLs can't go through next/image
                <img
                  src={urls[p.week]}
                  alt={`Week ${p.week} progress photo`}
                  className="w-32 h-44 object-cover rounded-xl border border-line"
                />
              ) : (
                <div className="w-32 h-44 rounded-xl bg-line animate-pulse" />
              )}
              <figcaption className="flex items-center justify-between mt-1 px-0.5">
                <span className="text-xs font-bold">Wk {p.week}</span>
                <button
                  onClick={() => deletePhoto(p.week)}
                  className="text-[10px] text-muted underline"
                >
                  delete
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="text-muted text-sm">
          Photos stay on this device. Same pose, same light, once a week.
        </p>
      )}
    </section>
  );
}

// ---------- Measurements ----------

function MeasurementSection() {
  const { data, addMeasurement } = useApp();
  const [open, setOpen] = useState(false);
  const [waist, setWaist] = useState("");
  const [chest, setChest] = useState("");
  const [arms, setArms] = useState("");

  const save = () => {
    if (!waist && !chest && !arms) return;
    addMeasurement({
      date: todayIso(),
      waist: parseFloat(waist) || undefined,
      chest: parseFloat(chest) || undefined,
      arms: parseFloat(arms) || undefined,
    });
    setWaist("");
    setChest("");
    setArms("");
    setOpen(false);
  };

  const latest = data.measurements[data.measurements.length - 1];

  return (
    <section className="card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-black text-lg">Measurements</h2>
        <button onClick={() => setOpen(!open)} className="text-sm font-bold text-accent">
          {open ? "Cancel" : "+ Add"}
        </button>
      </div>

      {open && (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ["Waist", waist, setWaist],
                ["Chest", chest, setChest],
                ["Arms", arms, setArms],
              ] as [string, string, (v: string) => void][]
            ).map(([label, val, set]) => (
              <label key={label} className="block">
                <span className="text-xs font-bold text-muted">{label} (in)</span>
                <input
                  type="number"
                  inputMode="decimal"
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  className="card w-full px-2 py-2 text-sm mt-0.5"
                />
              </label>
            ))}
          </div>
          <button
            onClick={save}
            className="w-full bg-accent text-white rounded-xl py-2.5 font-bold text-sm"
          >
            Save
          </button>
        </div>
      )}

      {data.measurements.length === 0 ? (
        !open && <p className="text-muted text-sm">Optional — waist, chest, arms.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-muted text-left">
              <th className="font-bold py-1">Date</th>
              <th className="font-bold">Waist</th>
              <th className="font-bold">Chest</th>
              <th className="font-bold">Arms</th>
            </tr>
          </thead>
          <tbody>
            {[...data.measurements].reverse().map((m) => (
              <tr key={m.date} className="border-t border-line/60 tabular-nums">
                <td className="py-1.5 text-muted">{shortDate(m.date)}</td>
                <td>{m.waist ?? "—"}</td>
                <td>{m.chest ?? "—"}</td>
                <td>{m.arms ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {latest && <span className="sr-only">Latest measurement {latest.date}</span>}
    </section>
  );
}

// ---------- Net change summary ----------

function ChangeSummary() {
  const { data } = useApp();
  const first = data.weights[0];
  const last = data.weights[data.weights.length - 1];
  const delta = Math.round((last.weight - first.weight) * 10) / 10;
  const down = delta < 0;

  return (
    <section className="card p-4 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-muted">
        Since {shortDate(first.date)}
      </p>
      <p className={`text-3xl font-black mt-1 ${down ? "text-good" : "text-ink"}`}>
        {down ? "" : "+"}
        {delta} lb
      </p>
    </section>
  );
}
