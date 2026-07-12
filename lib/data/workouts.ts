import { SplitDay } from "../types";

/**
 * The 5-day rotating split, built for Planet Fitness equipment:
 * machines, dumbbells (up to 75 lb), Smith machine, and cables —
 * no barbell bench or squat racks.
 *
 * Every session starts with the same 10-minute elliptical warm-up and
 * ends with 2-3 light cardio finisher sets (options listed per day).
 * Edit sets/reps/exercises here to customize your program.
 */

export const WARMUP = "10 min elliptical (easy pace, RPE 4-5)";

const STANDARD_FINISHERS = [
  "Incline treadmill walk — 10 min @ 8-10% incline, 3.0 mph",
  "Stair climber — 3 × 2 min intervals, 1 min easy between",
  "Elliptical intervals — 8 min alternating 1 min hard / 1 min easy",
];

export const SPLIT: SplitDay[] = [
  {
    id: "shoulders-triceps",
    name: "Shoulders + Triceps",
    emoji: "🏔️",
    exercises: [
      { id: "db-shoulder-press", name: "Seated Dumbbell Shoulder Press", equipment: "Dumbbell", targetSets: 4, targetReps: "8-12" },
      { id: "db-lateral-raise", name: "Dumbbell Lateral Raise", equipment: "Dumbbell", targetSets: 3, targetReps: "12-15" },
      { id: "reverse-pec-deck", name: "Reverse Pec Deck (Rear Delts)", equipment: "Machine", targetSets: 3, targetReps: "12-15" },
      { id: "cable-front-raise", name: "Cable Front Raise", equipment: "Cable", targetSets: 3, targetReps: "10-12" },
      { id: "rope-overhead-ext", name: "Cable Rope Overhead Triceps Extension", equipment: "Cable", targetSets: 3, targetReps: "10-12" },
      { id: "triceps-pushdown", name: "Triceps Rope Pushdown", equipment: "Cable", targetSets: 3, targetReps: "10-15" },
    ],
    finishers: STANDARD_FINISHERS,
  },
  {
    id: "chest-biceps",
    name: "Chest + Biceps",
    emoji: "🛡️",
    exercises: [
      { id: "smith-bench", name: "Smith Machine Bench Press", equipment: "Smith", targetSets: 4, targetReps: "8-10" },
      { id: "db-incline-press", name: "Incline Dumbbell Press", equipment: "Dumbbell", targetSets: 3, targetReps: "8-12" },
      { id: "pec-deck", name: "Pec Deck Fly", equipment: "Machine", targetSets: 3, targetReps: "10-15" },
      { id: "cable-crossover", name: "Low-to-High Cable Crossover", equipment: "Cable", targetSets: 3, targetReps: "12-15" },
      { id: "db-curl", name: "Dumbbell Curl (alternating)", equipment: "Dumbbell", targetSets: 3, targetReps: "10-12" },
      { id: "cable-hammer-curl", name: "Cable Rope Hammer Curl", equipment: "Cable", targetSets: 3, targetReps: "10-15" },
    ],
    finishers: STANDARD_FINISHERS,
  },
  {
    id: "back",
    name: "Back",
    emoji: "🪨",
    exercises: [
      { id: "lat-pulldown", name: "Lat Pulldown (wide grip)", equipment: "Cable", targetSets: 4, targetReps: "8-12" },
      { id: "seated-row", name: "Seated Cable Row", equipment: "Cable", targetSets: 3, targetReps: "8-12" },
      { id: "assisted-pullup", name: "Assisted Pull-Up Machine", equipment: "Machine", targetSets: 3, targetReps: "6-10" },
      { id: "db-row", name: "Single-Arm Dumbbell Row", equipment: "Dumbbell", targetSets: 3, targetReps: "8-12" },
      { id: "face-pull", name: "Cable Face Pull", equipment: "Cable", targetSets: 3, targetReps: "12-15" },
      { id: "back-extension", name: "Back Extension", equipment: "Machine", targetSets: 3, targetReps: "12-15" },
    ],
    finishers: STANDARD_FINISHERS,
  },
  {
    id: "legs",
    name: "Legs",
    emoji: "🦵",
    exercises: [
      { id: "leg-press", name: "Leg Press", equipment: "Machine", targetSets: 4, targetReps: "8-12" },
      { id: "smith-squat", name: "Smith Machine Squat", equipment: "Smith", targetSets: 3, targetReps: "8-10" },
      { id: "db-rdl", name: "Dumbbell Romanian Deadlift", equipment: "Dumbbell", targetSets: 3, targetReps: "10-12" },
      { id: "leg-extension", name: "Leg Extension", equipment: "Machine", targetSets: 3, targetReps: "12-15" },
      { id: "leg-curl", name: "Seated Leg Curl", equipment: "Machine", targetSets: 3, targetReps: "12-15" },
      { id: "calf-raise", name: "Machine Calf Raise", equipment: "Machine", targetSets: 4, targetReps: "15-20" },
    ],
    finishers: STANDARD_FINISHERS,
  },
  {
    id: "core-cardio",
    name: "Core + Cardio",
    emoji: "🔥",
    exercises: [
      { id: "ab-crunch-machine", name: "Ab Crunch Machine", equipment: "Machine", targetSets: 4, targetReps: "12-15" },
      { id: "captains-chair", name: "Captain's Chair Knee Raise", equipment: "Bodyweight", targetSets: 3, targetReps: "10-15" },
      { id: "cable-woodchopper", name: "Cable Woodchopper", equipment: "Cable", targetSets: 3, targetReps: "10-12 /side" },
      { id: "torso-rotation", name: "Torso Rotation Machine", equipment: "Machine", targetSets: 3, targetReps: "12-15 /side" },
      { id: "plank", name: "Plank (log seconds as reps)", equipment: "Bodyweight", targetSets: 3, targetReps: "45-60s" },
    ],
    finishers: [
      "Stair climber — 10 min steady (this day is cardio-heavy)",
      "Incline treadmill walk — 12 min @ 10% incline",
      "Elliptical intervals — 10 min alternating 1 min hard / 1 min easy",
    ],
  },
];

export function getSplitDay(id: string): SplitDay | undefined {
  return SPLIT.find((d) => d.id === id);
}
