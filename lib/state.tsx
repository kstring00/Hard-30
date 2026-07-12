"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AppData,
  DEFAULT_DATA,
  FoodEntry,
  HabitKey,
  MealPlan,
  MeasurementEntry,
  PhotoMeta,
  Recipe,
  Settings,
  WeightEntry,
  WorkoutSession,
} from "./types";
import { storage, photoStore } from "./storage";
import { emptyDay } from "./challenge";

/**
 * Single app-state context. Loads once from the storage adapter on mount
 * (client-only, so there's no SSR/localStorage mismatch) and persists on
 * every change. All mutations go through the actions below — components
 * never write to storage directly.
 */

interface AppState {
  data: AppData;
  /** False until storage has been read on the client. */
  ready: boolean;
  updateSettings(patch: Partial<Settings>): void;
  toggleHabit(date: string, key: HabitKey): void;
  saveWorkout(session: WorkoutSession): void;
  addFood(entry: FoodEntry): void;
  removeFood(id: string): void;
  setPlanBatches(weekStart: string, recipeId: string, count: number): void;
  toggleGroceryItem(weekStart: string, item: string): void;
  addWeight(entry: WeightEntry): void;
  addMeasurement(entry: MeasurementEntry): void;
  savePhoto(meta: PhotoMeta, blob: Blob): Promise<void>;
  deletePhoto(week: number): Promise<void>;
  toggleKetoFlu(id: string): void;
  addCustomRecipe(recipe: Recipe): void;
  resetAll(): Promise<void>;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(DEFAULT_DATA);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  // Load once on the client. localStorage is an external store that only
  // exists after mount, so this one-time hydration setState is intentional.
  useEffect(() => {
    const stored = storage.load();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) setData(stored);
    loaded.current = true;
    setReady(true);
  }, []);

  // Persist after every change (but never before the initial load,
  // which would clobber stored data with defaults).
  useEffect(() => {
    if (loaded.current) storage.save(data);
  }, [data]);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setData((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
  }, []);

  const toggleHabit = useCallback((date: string, key: HabitKey) => {
    setData((d) => {
      const day = d.days[date] ?? emptyDay(date);
      return {
        ...d,
        days: {
          ...d.days,
          [date]: { ...day, habits: { ...day.habits, [key]: !day.habits[key] } },
        },
      };
    });
  }, []);

  const saveWorkout = useCallback((session: WorkoutSession) => {
    setData((d) => ({
      ...d,
      workouts: { ...d.workouts, [session.date]: session },
    }));
  }, []);

  const addFood = useCallback((entry: FoodEntry) => {
    setData((d) => ({ ...d, foodLog: [...d.foodLog, entry] }));
  }, []);

  const removeFood = useCallback((id: string) => {
    setData((d) => ({ ...d, foodLog: d.foodLog.filter((e) => e.id !== id) }));
  }, []);

  const setPlanBatches = useCallback(
    (weekStart: string, recipeId: string, count: number) => {
      setData((d) => {
        const plan: MealPlan = d.mealPlans[weekStart] ?? {
          weekStart,
          batches: {},
          checkedItems: [],
        };
        const batches = { ...plan.batches };
        if (count <= 0) delete batches[recipeId];
        else batches[recipeId] = count;
        return {
          ...d,
          mealPlans: { ...d.mealPlans, [weekStart]: { ...plan, batches } },
        };
      });
    },
    []
  );

  const toggleGroceryItem = useCallback((weekStart: string, item: string) => {
    setData((d) => {
      const plan = d.mealPlans[weekStart];
      if (!plan) return d;
      const checked = plan.checkedItems.includes(item)
        ? plan.checkedItems.filter((i) => i !== item)
        : [...plan.checkedItems, item];
      return {
        ...d,
        mealPlans: {
          ...d.mealPlans,
          [weekStart]: { ...plan, checkedItems: checked },
        },
      };
    });
  }, []);

  const addWeight = useCallback((entry: WeightEntry) => {
    setData((d) => ({
      ...d,
      // One entry per date — a re-log replaces the old value.
      weights: [...d.weights.filter((w) => w.date !== entry.date), entry].sort(
        (a, b) => a.date.localeCompare(b.date)
      ),
    }));
  }, []);

  const addMeasurement = useCallback((entry: MeasurementEntry) => {
    setData((d) => ({
      ...d,
      measurements: [
        ...d.measurements.filter((m) => m.date !== entry.date),
        entry,
      ].sort((a, b) => a.date.localeCompare(b.date)),
    }));
  }, []);

  const savePhoto = useCallback(async (meta: PhotoMeta, blob: Blob) => {
    await photoStore.put(meta.week, blob);
    setData((d) => ({
      ...d,
      photos: [...d.photos.filter((p) => p.week !== meta.week), meta].sort(
        (a, b) => a.week - b.week
      ),
    }));
  }, []);

  const deletePhoto = useCallback(async (week: number) => {
    await photoStore.delete(week);
    setData((d) => ({ ...d, photos: d.photos.filter((p) => p.week !== week) }));
  }, []);

  const toggleKetoFlu = useCallback((id: string) => {
    setData((d) => ({
      ...d,
      ketoFlu: { ...d.ketoFlu, [id]: !d.ketoFlu[id] },
    }));
  }, []);

  const addCustomRecipe = useCallback((recipe: Recipe) => {
    setData((d) => ({ ...d, customRecipes: [...d.customRecipes, recipe] }));
  }, []);

  const resetAll = useCallback(async () => {
    await photoStore.clear();
    storage.clear();
    setData(DEFAULT_DATA);
  }, []);

  return (
    <Ctx.Provider
      value={{
        data,
        ready,
        updateSettings,
        toggleHabit,
        saveWorkout,
        addFood,
        removeFood,
        setPlanBatches,
        toggleGroceryItem,
        addWeight,
        addMeasurement,
        savePhoto,
        deletePhoto,
        toggleKetoFlu,
        addCustomRecipe,
        resetAll,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
