/**
 * Core domain types for Hard 30.
 *
 * Everything here is plain JSON-serializable data so the whole app state
 * can round-trip through localStorage (or any future backend) unchanged.
 */

/** The seven daily non-negotiables. `photo` only applies on the weekly photo day. */
export type HabitKey =
  | "keto"
  | "workout"
  | "water"
  | "reading"
  | "selfControl"
  | "lovingOthers"
  | "photo";

export const HABIT_KEYS: HabitKey[] = [
  "keto",
  "workout",
  "water",
  "reading",
  "selfControl",
  "lovingOthers",
  "photo",
];

/** User configuration captured during first-launch setup (editable later in Settings). */
export interface Settings {
  /** ISO date (yyyy-mm-dd) the 30-day challenge starts. */
  startDate: string;
  /** The self-control habit the user picked, e.g. "No phone first 30 min". */
  selfControlHabit: string;
  /** The loving-others habit the user picked, e.g. "One intentional text/call". */
  lovingOthersHabit: string;
  /** Weekday (0=Sun..6=Sat) the weekly progress photo is due. */
  photoWeekday: number;
  /** Weekdays (0=Sun..6=Sat) that are gym rest days; the split skips over them. */
  restWeekdays: number[];
  /** UI theme. */
  theme: "light" | "dark" | "system";
  /** Play a click sound when checking boxes. */
  soundOn: boolean;
  /** False until the setup wizard has been completed. */
  setupComplete: boolean;
}

/** Habit checkboxes for a single challenge day, keyed by ISO date. */
export interface DayRecord {
  date: string;
  habits: Partial<Record<HabitKey, boolean>>;
}

// ---------- Workouts ----------

export interface ExerciseTemplate {
  id: string;
  name: string;
  /** e.g. "Machine", "Dumbbell", "Smith", "Cable", "Bodyweight", "Cardio" */
  equipment: string;
  targetSets: number;
  /** Display string, e.g. "8-12" */
  targetReps: string;
  notes?: string;
}

/** One day of the rotating split (e.g. "Shoulders + Triceps"). */
export interface SplitDay {
  id: string;
  name: string;
  emoji: string;
  exercises: ExerciseTemplate[];
  /** Cardio finisher options shown at the end of the session. */
  finishers: string[];
}

export interface SetLog {
  weight: number; // lbs; 0 for bodyweight/cardio
  reps: number;
}

export interface ExerciseLog {
  exerciseId: string;
  sets: SetLog[];
}

/** A logged gym session, keyed by ISO date. */
export interface WorkoutSession {
  date: string;
  splitDayId: string;
  warmupDone: boolean;
  finisherDone: boolean;
  exercises: ExerciseLog[];
  notes?: string;
}

// ---------- Food ----------

/** Macros are always per serving. */
export interface Macros {
  calories: number;
  fat: number;
  protein: number;
  netCarbs: number;
}

export interface Ingredient {
  item: string;
  /** Human-readable quantity for ONE batch of the recipe, e.g. "2 lb". */
  qty: string;
}

export interface Recipe extends Macros {
  id: string;
  name: string;
  emoji: string;
  servings: number;
  ingredients: Ingredient[];
  tags: string[];
  instructions?: string;
}

/** One line in the daily food log (quick-add from a recipe or manual entry). */
export interface FoodEntry extends Macros {
  id: string;
  date: string;
  name: string;
  recipeId?: string;
  servings: number;
}

/** Weekly meal-prep plan: recipe id -> number of batches to prep. */
export interface MealPlan {
  /** ISO date of the Monday the plan covers. */
  weekStart: string;
  batches: Record<string, number>;
  /** Grocery items the user has already checked off in the list. */
  checkedItems: string[];
}

// ---------- Progress ----------

export interface WeightEntry {
  date: string;
  /** lbs */
  weight: number;
}

export interface MeasurementEntry {
  date: string;
  waist?: number;
  chest?: number;
  arms?: number;
}

/** Metadata for a weekly progress photo; the image blob lives in IndexedDB. */
export interface PhotoMeta {
  /** Challenge week number, 1-5. */
  week: number;
  date: string;
}

/** Which keto-flu reminders have been checked off during week one. */
export type KetoFluChecks = Record<string, boolean>;

/** Everything the app persists, in one bag — makes export/import trivial. */
export interface AppData {
  settings: Settings;
  days: Record<string, DayRecord>;
  workouts: Record<string, WorkoutSession>;
  foodLog: FoodEntry[];
  mealPlans: Record<string, MealPlan>;
  weights: WeightEntry[];
  measurements: MeasurementEntry[];
  photos: PhotoMeta[];
  ketoFlu: KetoFluChecks;
  customRecipes: Recipe[];
}

export const DEFAULT_SETTINGS: Settings = {
  startDate: "",
  selfControlHabit: "No phone for the first 30 minutes of the day",
  lovingOthersHabit: "One intentional text or call",
  photoWeekday: 1, // Monday
  restWeekdays: [0], // Sunday
  theme: "system",
  soundOn: true,
  setupComplete: false,
};

export const DEFAULT_DATA: AppData = {
  settings: DEFAULT_SETTINGS,
  days: {},
  workouts: {},
  foodLog: [],
  mealPlans: {},
  weights: [],
  measurements: [],
  photos: [],
  ketoFlu: {},
  customRecipes: [],
};

/** Daily net-carb ceiling (g) for the keto non-negotiable. */
export const NET_CARB_LIMIT = 25;
export const CHALLENGE_DAYS = 30;
