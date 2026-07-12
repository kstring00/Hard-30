import { Recipe } from "../types";

/**
 * Seed keto recipes. Macros are PER SERVING; ingredient quantities are for
 * ONE full batch (all servings). Net carbs = total carbs minus fiber.
 * Numbers are sensible estimates — tweak to match your exact brands.
 */
export const RECIPES: Recipe[] = [
  {
    id: "sheet-pan-chicken",
    name: "Sheet-Pan Chicken Thighs & Broccoli",
    emoji: "🍗",
    servings: 4,
    calories: 420, fat: 28, protein: 35, netCarbs: 5,
    tags: ["meal-prep", "dinner"],
    ingredients: [
      { item: "Chicken thighs (boneless, skin-on)", qty: "2 lb" },
      { item: "Broccoli florets", qty: "1.5 lb" },
      { item: "Olive oil", qty: "3 tbsp" },
      { item: "Garlic powder", qty: "1 tsp" },
      { item: "Smoked paprika", qty: "1 tsp" },
    ],
    instructions:
      "Toss everything with oil and spices on a sheet pan. Roast at 425°F for 25-30 min until chicken hits 165°F.",
  },
  {
    id: "egg-muffins",
    name: "Bacon Cheddar Egg Muffin Cups",
    emoji: "🥚",
    servings: 6,
    calories: 220, fat: 16, protein: 14, netCarbs: 2,
    tags: ["breakfast", "meal-prep"],
    ingredients: [
      { item: "Eggs", qty: "12" },
      { item: "Bacon", qty: "8 slices" },
      { item: "Cheddar cheese (shredded)", qty: "1 cup" },
      { item: "Bell pepper", qty: "1" },
      { item: "Heavy cream", qty: "0.25 cup" },
    ],
    instructions:
      "Whisk eggs with cream, stir in cooked bacon, cheese, diced pepper. Fill a greased 12-cup muffin tin; bake 350°F for 20 min. 2 muffins per serving.",
  },
  {
    id: "taco-bowls",
    name: "Beef Taco Bowls (Cauli Rice)",
    emoji: "🌮",
    servings: 4,
    calories: 480, fat: 34, protein: 32, netCarbs: 7,
    tags: ["meal-prep", "dinner"],
    ingredients: [
      { item: "Ground beef (80/20)", qty: "1.5 lb" },
      { item: "Cauliflower rice", qty: "1.5 lb" },
      { item: "Taco seasoning (no sugar)", qty: "3 tbsp" },
      { item: "Cheddar cheese (shredded)", qty: "1 cup" },
      { item: "Sour cream", qty: "0.5 cup" },
      { item: "Salsa (no sugar added)", qty: "0.5 cup" },
      { item: "Avocado", qty: "2" },
    ],
    instructions:
      "Brown beef with seasoning; sauté cauli rice. Assemble bowls with cheese, sour cream, salsa, and half an avocado each.",
  },
  {
    id: "burger-bowls",
    name: "Burger Bowls",
    emoji: "🍔",
    servings: 4,
    calories: 520, fat: 38, protein: 33, netCarbs: 6,
    tags: ["dinner"],
    ingredients: [
      { item: "Ground beef (80/20)", qty: "1.5 lb" },
      { item: "Romaine lettuce", qty: "2 heads" },
      { item: "Cheddar cheese (shredded)", qty: "1 cup" },
      { item: "Pickles", qty: "4" },
      { item: "Tomato", qty: "1" },
      { item: "Mayonnaise", qty: "0.5 cup" },
      { item: "Mustard", qty: "2 tbsp" },
    ],
    instructions:
      "Brown seasoned beef. Serve over chopped romaine with cheese, pickles, tomato, and a mayo-mustard 'burger sauce'.",
  },
  {
    id: "salmon-asparagus",
    name: "Garlic Butter Salmon & Asparagus",
    emoji: "🐟",
    servings: 4,
    calories: 410, fat: 26, protein: 36, netCarbs: 4,
    tags: ["dinner", "fast"],
    ingredients: [
      { item: "Salmon fillets", qty: "4 (6 oz each)" },
      { item: "Asparagus", qty: "1.5 lb" },
      { item: "Butter", qty: "4 tbsp" },
      { item: "Garlic", qty: "4 cloves" },
      { item: "Lemon", qty: "1" },
    ],
    instructions:
      "Sheet-pan: salmon and asparagus with garlic butter, 400°F for 12-15 min. Finish with lemon.",
  },
  {
    id: "buffalo-casserole",
    name: "Buffalo Chicken Casserole",
    emoji: "🌶️",
    servings: 6,
    calories: 390, fat: 26, protein: 31, netCarbs: 4,
    tags: ["meal-prep", "dinner"],
    ingredients: [
      { item: "Chicken breast (cooked, shredded)", qty: "2 lb" },
      { item: "Cream cheese", qty: "8 oz" },
      { item: "Buffalo sauce", qty: "0.5 cup" },
      { item: "Ranch dressing", qty: "0.25 cup" },
      { item: "Mozzarella cheese (shredded)", qty: "1.5 cups" },
      { item: "Celery", qty: "3 stalks" },
    ],
    instructions:
      "Mix chicken with cream cheese, buffalo sauce, ranch, and celery. Top with mozzarella; bake 375°F for 20 min.",
  },
  {
    id: "no-bean-chili",
    name: "No-Bean Keto Chili",
    emoji: "🍲",
    servings: 6,
    calories: 350, fat: 22, protein: 28, netCarbs: 8,
    tags: ["meal-prep", "dinner"],
    ingredients: [
      { item: "Ground beef (80/20)", qty: "2 lb" },
      { item: "Crushed tomatoes", qty: "14 oz can" },
      { item: "Beef broth", qty: "1 cup" },
      { item: "Bell pepper", qty: "2" },
      { item: "Onion", qty: "0.5" },
      { item: "Chili powder", qty: "3 tbsp" },
      { item: "Cumin", qty: "1 tbsp" },
    ],
    instructions:
      "Brown beef with onion and pepper; add tomatoes, broth, spices. Simmer 30+ min. Freezes great.",
  },
  {
    id: "steak-bites",
    name: "Garlic Butter Steak Bites & Zucchini",
    emoji: "🥩",
    servings: 4,
    calories: 440, fat: 30, protein: 34, netCarbs: 5,
    tags: ["dinner", "fast"],
    ingredients: [
      { item: "Sirloin steak (cubed)", qty: "1.5 lb" },
      { item: "Zucchini", qty: "3" },
      { item: "Butter", qty: "4 tbsp" },
      { item: "Garlic", qty: "5 cloves" },
    ],
    instructions:
      "Sear steak cubes in butter 2-3 min; remove. Sauté zucchini and garlic in the same pan; toss together.",
  },
  {
    id: "tuscan-chicken",
    name: "Creamy Tuscan Chicken",
    emoji: "🧄",
    servings: 4,
    calories: 470, fat: 33, protein: 35, netCarbs: 6,
    tags: ["dinner"],
    ingredients: [
      { item: "Chicken breast", qty: "2 lb" },
      { item: "Heavy cream", qty: "1 cup" },
      { item: "Spinach", qty: "3 cups" },
      { item: "Sun-dried tomatoes", qty: "0.33 cup" },
      { item: "Parmesan cheese (grated)", qty: "0.5 cup" },
      { item: "Garlic", qty: "4 cloves" },
    ],
    instructions:
      "Sear chicken; set aside. Simmer cream, garlic, parmesan, sun-dried tomatoes, and spinach. Return chicken to sauce.",
  },
  {
    id: "cauli-fried-rice",
    name: "Chicken Cauliflower Fried Rice",
    emoji: "🍚",
    servings: 4,
    calories: 380, fat: 22, protein: 30, netCarbs: 8,
    tags: ["meal-prep", "dinner"],
    ingredients: [
      { item: "Chicken thighs (boneless)", qty: "1.5 lb" },
      { item: "Cauliflower rice", qty: "1.5 lb" },
      { item: "Eggs", qty: "3" },
      { item: "Soy sauce (or coconut aminos)", qty: "3 tbsp" },
      { item: "Sesame oil", qty: "1 tbsp" },
      { item: "Green onions", qty: "4" },
    ],
    instructions:
      "Stir-fry diced chicken; scramble in eggs; add cauli rice, soy, sesame oil. Top with green onion.",
  },
  {
    id: "zoodle-alfredo",
    name: "Chicken Zoodle Alfredo",
    emoji: "🍝",
    servings: 4,
    calories: 450, fat: 32, protein: 30, netCarbs: 7,
    tags: ["dinner"],
    ingredients: [
      { item: "Chicken breast", qty: "1.5 lb" },
      { item: "Zucchini (spiralized)", qty: "4" },
      { item: "Heavy cream", qty: "1 cup" },
      { item: "Parmesan cheese (grated)", qty: "0.75 cup" },
      { item: "Butter", qty: "2 tbsp" },
      { item: "Garlic", qty: "3 cloves" },
    ],
    instructions:
      "Make alfredo with butter, cream, garlic, parmesan. Toss with grilled chicken and lightly sautéed zoodles.",
  },
  {
    id: "cheeseburger-soup",
    name: "Bacon Cheeseburger Soup",
    emoji: "🥣",
    servings: 6,
    calories: 400, fat: 30, protein: 24, netCarbs: 5,
    tags: ["meal-prep", "dinner"],
    ingredients: [
      { item: "Ground beef (80/20)", qty: "1.5 lb" },
      { item: "Bacon", qty: "6 slices" },
      { item: "Beef broth", qty: "4 cups" },
      { item: "Cream cheese", qty: "8 oz" },
      { item: "Cheddar cheese (shredded)", qty: "1.5 cups" },
      { item: "Heavy cream", qty: "0.5 cup" },
    ],
    instructions:
      "Brown beef and bacon; add broth and simmer. Melt in cream cheese, cheddar, and cream. Season to taste.",
  },
  {
    id: "chicken-caesar",
    name: "Chicken Caesar Salad (No Croutons)",
    emoji: "🥗",
    servings: 2,
    calories: 430, fat: 30, protein: 33, netCarbs: 4,
    tags: ["lunch", "fast"],
    ingredients: [
      { item: "Chicken breast", qty: "1 lb" },
      { item: "Romaine lettuce", qty: "1 head" },
      { item: "Caesar dressing (full-fat)", qty: "4 tbsp" },
      { item: "Parmesan cheese (grated)", qty: "0.25 cup" },
    ],
    instructions:
      "Grill sliced chicken; toss with romaine, dressing, and parmesan.",
  },
  {
    id: "cobb-salad",
    name: "Cobb Salad with Ranch",
    emoji: "🥓",
    servings: 2,
    calories: 520, fat: 40, protein: 30, netCarbs: 6,
    tags: ["lunch"],
    ingredients: [
      { item: "Chicken breast", qty: "0.75 lb" },
      { item: "Bacon", qty: "4 slices" },
      { item: "Eggs", qty: "2" },
      { item: "Avocado", qty: "1" },
      { item: "Blue cheese (crumbled)", qty: "0.25 cup" },
      { item: "Romaine lettuce", qty: "1 head" },
      { item: "Ranch dressing", qty: "4 tbsp" },
    ],
    instructions:
      "Arrange chicken, bacon, hard-boiled eggs, avocado, and blue cheese over romaine; drizzle ranch.",
  },
  {
    id: "pulled-pork-wraps",
    name: "Pulled Pork Lettuce Wraps",
    emoji: "🥬",
    servings: 6,
    calories: 360, fat: 24, protein: 28, netCarbs: 4,
    tags: ["meal-prep", "lunch"],
    ingredients: [
      { item: "Pork shoulder", qty: "3 lb" },
      { item: "Butter lettuce", qty: "2 heads" },
      { item: "Sugar-free BBQ sauce", qty: "0.5 cup" },
      { item: "Coleslaw mix (no dressing)", qty: "2 cups" },
      { item: "Mayonnaise", qty: "0.25 cup" },
    ],
    instructions:
      "Slow-cook pork 8 hrs; shred and toss with BBQ sauce. Serve in lettuce cups with quick mayo slaw.",
  },
  {
    id: "shrimp-stirfry",
    name: "Sesame Shrimp & Broccoli Stir-Fry",
    emoji: "🍤",
    servings: 4,
    calories: 300, fat: 14, protein: 32, netCarbs: 7,
    tags: ["dinner", "fast"],
    ingredients: [
      { item: "Shrimp (peeled)", qty: "1.5 lb" },
      { item: "Broccoli florets", qty: "1 lb" },
      { item: "Soy sauce (or coconut aminos)", qty: "3 tbsp" },
      { item: "Sesame oil", qty: "1 tbsp" },
      { item: "Ginger (fresh)", qty: "1 tbsp" },
      { item: "Garlic", qty: "3 cloves" },
    ],
    instructions:
      "Stir-fry broccoli; add shrimp, garlic, ginger. Finish with soy and sesame oil.",
  },
  {
    id: "sausage-peppers",
    name: "Sausage & Peppers Skillet",
    emoji: "🫑",
    servings: 4,
    calories: 430, fat: 33, protein: 24, netCarbs: 8,
    tags: ["meal-prep", "dinner", "fast"],
    ingredients: [
      { item: "Italian sausage links", qty: "1.5 lb" },
      { item: "Bell pepper", qty: "3" },
      { item: "Onion", qty: "0.5" },
      { item: "Olive oil", qty: "2 tbsp" },
      { item: "Italian seasoning", qty: "1 tbsp" },
    ],
    instructions:
      "Brown sliced sausage; sauté peppers and onion in the same skillet; combine and season.",
  },
  {
    id: "egg-salad",
    name: "Deviled Egg Salad",
    emoji: "🥪",
    servings: 4,
    calories: 280, fat: 22, protein: 14, netCarbs: 2,
    tags: ["lunch", "snack", "fast"],
    ingredients: [
      { item: "Eggs", qty: "8" },
      { item: "Mayonnaise", qty: "0.33 cup" },
      { item: "Dijon mustard", qty: "1 tbsp" },
      { item: "Celery", qty: "2 stalks" },
      { item: "Paprika", qty: "0.5 tsp" },
    ],
    instructions:
      "Chop hard-boiled eggs; mix with mayo, dijon, celery. Dust with paprika. Eat solo or in lettuce cups.",
  },
  {
    id: "pizza-chicken",
    name: "Pepperoni Pizza Chicken Bake",
    emoji: "🍕",
    servings: 4,
    calories: 410, fat: 25, protein: 40, netCarbs: 4,
    tags: ["dinner"],
    ingredients: [
      { item: "Chicken breast", qty: "2 lb" },
      { item: "Sugar-free marinara", qty: "0.75 cup" },
      { item: "Mozzarella cheese (shredded)", qty: "1.5 cups" },
      { item: "Pepperoni", qty: "3 oz" },
      { item: "Italian seasoning", qty: "1 tsp" },
    ],
    instructions:
      "Sear chicken; top with marinara, mozzarella, and pepperoni. Bake 400°F until 165°F and bubbly.",
  },
  {
    id: "snack-box",
    name: "Cheese & Charcuterie Snack Box",
    emoji: "🧀",
    servings: 1,
    calories: 350, fat: 28, protein: 18, netCarbs: 3,
    tags: ["snack", "fast"],
    ingredients: [
      { item: "Salami", qty: "2 oz" },
      { item: "Cheddar cheese (cubed)", qty: "2 oz" },
      { item: "Almonds", qty: "0.25 cup" },
      { item: "Olives", qty: "6" },
    ],
    instructions: "Assemble. Zero cooking — the emergency keto option.",
  },
];

export function getRecipe(id: string, custom: Recipe[] = []): Recipe | undefined {
  return RECIPES.find((r) => r.id === id) ?? custom.find((r) => r.id === id);
}

/** Keto-flu prevention checklist shown during week one. */
export const KETO_FLU_ITEMS = [
  { id: "sodium", label: "Sodium: 3-5g/day — salt food generously, drink broth" },
  { id: "potassium", label: "Potassium: avocado, spinach, salmon (or lite-salt)" },
  { id: "magnesium", label: "Magnesium: 300-400mg supplement before bed" },
  { id: "water", label: "Extra water — keto flushes water fast the first week" },
  { id: "electrolyte-drink", label: "Electrolyte drink (sugar-free) during workouts" },
  { id: "fat", label: "Don't fear fat — eat enough to keep energy up" },
];
