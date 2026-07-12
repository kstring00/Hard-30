import { Recipe } from "./types";

/**
 * Consolidated grocery list generation for the weekly meal-prep plan.
 */

export interface GroceryLine {
  item: string;
  /** e.g. "3 lb" when quantities could be combined, else "2 lb + 8 oz". */
  qty: string;
}

/** Multiply a human quantity string ("2 lb", "0.5 cup", "4") by n batches. */
function multiplyQty(qty: string, n: number): string {
  if (n === 1) return qty;
  const m = qty.match(/^([\d.]+)\s*(.*)$/);
  if (m) {
    const num = parseFloat(m[1]) * n;
    const rounded = Math.round(num * 100) / 100;
    return m[2] ? `${rounded} ${m[2]}` : String(rounded);
  }
  return `${n}× ${qty}`;
}

/** Try to add two quantity strings; falls back to "a + b" when units differ. */
function combineQty(a: string, b: string): string {
  const ma = a.match(/^([\d.]+)\s*(.*)$/);
  const mb = b.match(/^([\d.]+)\s*(.*)$/);
  if (ma && mb && ma[2] === mb[2]) {
    const num = Math.round((parseFloat(ma[1]) + parseFloat(mb[1])) * 100) / 100;
    return ma[2] ? `${num} ${ma[2]}` : String(num);
  }
  return `${a} + ${b}`;
}

/**
 * Build the consolidated grocery list for a set of recipe batches
 * (recipeId -> batch count). Same-named ingredients merge into one line.
 */
export function buildGroceryList(
  batches: Record<string, number>,
  resolve: (id: string) => Recipe | undefined
): GroceryLine[] {
  const lines = new Map<string, string>();
  for (const [recipeId, count] of Object.entries(batches)) {
    if (count <= 0) continue;
    const recipe = resolve(recipeId);
    if (!recipe) continue;
    for (const ing of recipe.ingredients) {
      const qty = multiplyQty(ing.qty, count);
      const existing = lines.get(ing.item);
      lines.set(ing.item, existing ? combineQty(existing, qty) : qty);
    }
  }
  return [...lines.entries()]
    .map(([item, qty]) => ({ item, qty }))
    .sort((a, b) => a.item.localeCompare(b.item));
}
