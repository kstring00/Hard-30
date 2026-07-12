"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/lib/state";
import { mondayOf, shortDate, todayIso } from "@/lib/dates";
import { challengeStats, dayMacros } from "@/lib/challenge";
import { KETO_FLU_ITEMS, RECIPES, getRecipe } from "@/lib/data/recipes";
import { buildGroceryList } from "@/lib/grocery";
import { FoodEntry, Recipe } from "@/lib/types";
import NetCarbMeter from "@/components/NetCarbMeter";
import Checkbox from "@/components/Checkbox";

/**
 * Food hub with three tabs:
 *  - Log:     today's entries + running macro totals + net-carb meter
 *  - Recipes: seeded keto recipes, quick-add to the log
 *  - Prep:    weekly batch plan + consolidated grocery list
 * A keto-flu checklist shows during week one.
 */

type Tab = "log" | "recipes" | "prep";

export default function FoodPage() {
  const [tab, setTab] = useState<Tab>("log");

  return (
    <div className="space-y-4">
      <div className="card p-1 flex">
        {(
          [
            ["log", "Log"],
            ["recipes", "Recipes"],
            ["prep", "Meal Prep"],
          ] as [Tab, string][]
        ).map(([t, label]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-xl text-sm font-bold transition-colors ${
              tab === t ? "bg-accent text-white" : "text-muted"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "log" && <LogTab />}
      {tab === "recipes" && <RecipesTab />}
      {tab === "prep" && <PrepTab />}
    </div>
  );
}

// ---------- Log ----------

function LogTab() {
  const { data, addFood, removeFood } = useApp();
  const today = todayIso();
  const macros = dayMacros(data.foodLog, today);
  const entries = data.foodLog.filter((e) => e.date === today);
  const stats = challengeStats(data);
  const inWeekOne = stats.currentDay >= 1 && stats.currentDay <= 7;
  const allRecipes = [...RECIPES, ...data.customRecipes];

  const [manualOpen, setManualOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);

  return (
    <div className="space-y-4">
      <section className="card p-4 space-y-3">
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
      </section>

      <div className="flex gap-2">
        <button
          onClick={() => {
            setQuickOpen(!quickOpen);
            setManualOpen(false);
          }}
          className="flex-1 bg-accent text-white rounded-xl py-2.5 font-bold text-sm"
        >
          + From recipes
        </button>
        <button
          onClick={() => {
            setManualOpen(!manualOpen);
            setQuickOpen(false);
          }}
          className="flex-1 card py-2.5 font-bold text-sm"
        >
          + Manual entry
        </button>
      </div>

      {quickOpen && (
        <section className="card p-3 space-y-1 max-h-72 overflow-y-auto">
          {allRecipes.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                addFood({
                  id: crypto.randomUUID(),
                  date: today,
                  name: r.name,
                  recipeId: r.id,
                  servings: 1,
                  calories: r.calories,
                  fat: r.fat,
                  protein: r.protein,
                  netCarbs: r.netCarbs,
                });
                setQuickOpen(false);
              }}
              className="w-full flex items-center justify-between px-2 py-2 rounded-lg active:bg-line/40 text-left"
            >
              <span className="text-sm font-medium">
                {r.emoji} {r.name}
              </span>
              <span className="text-xs text-muted tabular-nums shrink-0 ml-2">
                {r.netCarbs}g nc · {r.calories} cal
              </span>
            </button>
          ))}
        </section>
      )}

      {manualOpen && (
        <ManualEntryForm
          onAdd={(e) => {
            addFood(e);
            setManualOpen(false);
          }}
        />
      )}

      <section className="card p-4">
        <h2 className="font-black mb-2">Today&apos;s log</h2>
        {entries.length === 0 ? (
          <p className="text-muted text-sm">Nothing logged yet.</p>
        ) : (
          <ul className="divide-y divide-line/60">
            {entries.map((e) => (
              <li key={e.id} className="py-2 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">
                    {e.name}
                    {e.servings !== 1 && (
                      <span className="text-muted"> × {e.servings}</span>
                    )}
                  </p>
                  <p className="text-xs text-muted tabular-nums">
                    {Math.round(e.netCarbs * e.servings * 10) / 10}g net carbs ·{" "}
                    {Math.round(e.calories * e.servings)} cal ·{" "}
                    {Math.round(e.protein * e.servings)}g protein
                  </p>
                </div>
                <button
                  aria-label={`Remove ${e.name}`}
                  onClick={() => removeFood(e.id)}
                  className="text-muted text-lg px-2 shrink-0"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {inWeekOne && <KetoFluCard />}
    </div>
  );
}

function ManualEntryForm({ onAdd }: { onAdd: (e: FoodEntry) => void }) {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [fat, setFat] = useState("");
  const [protein, setProtein] = useState("");
  const [netCarbs, setNetCarbs] = useState("");

  const field = (
    label: string,
    value: string,
    set: (v: string) => void,
    text = false
  ) => (
    <label className="block">
      <span className="text-xs font-bold text-muted">{label}</span>
      <input
        type={text ? "text" : "number"}
        inputMode={text ? "text" : "decimal"}
        value={value}
        onChange={(e) => set(e.target.value)}
        className="card w-full px-3 py-2 text-sm mt-0.5"
      />
    </label>
  );

  return (
    <section className="card p-4 space-y-2">
      {field("Food name", name, setName, true)}
      <div className="grid grid-cols-2 gap-2">
        {field("Calories", calories, setCalories)}
        {field("Net carbs (g)", netCarbs, setNetCarbs)}
        {field("Protein (g)", protein, setProtein)}
        {field("Fat (g)", fat, setFat)}
      </div>
      <button
        disabled={!name.trim()}
        onClick={() =>
          onAdd({
            id: crypto.randomUUID(),
            date: todayIso(),
            name: name.trim(),
            servings: 1,
            calories: Number(calories) || 0,
            fat: Number(fat) || 0,
            protein: Number(protein) || 0,
            netCarbs: Number(netCarbs) || 0,
          })
        }
        className="w-full bg-accent text-white rounded-xl py-2.5 font-bold text-sm disabled:opacity-40"
      >
        Add to log
      </button>
    </section>
  );
}

function KetoFluCard() {
  const { data, toggleKetoFlu } = useApp();
  return (
    <section className="card p-4 !border-accent/50">
      <h2 className="font-black mb-1">⚡ Week 1: beat the keto flu</h2>
      <p className="text-xs text-muted mb-2">
        Most “keto flu” is just electrolytes. Cover these daily:
      </p>
      <ul className="space-y-1">
        {KETO_FLU_ITEMS.map((item) => (
          <li key={item.id} className="flex items-center gap-2.5 py-1">
            <Checkbox
              size={22}
              checked={!!data.ketoFlu[item.id]}
              onToggle={() => toggleKetoFlu(item.id)}
              label={item.label}
            />
            <span
              className={`text-xs font-medium ${
                data.ketoFlu[item.id] ? "line-through text-muted" : ""
              }`}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------- Recipes ----------

function RecipesTab() {
  const { data, addFood } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const allRecipes = [...RECIPES, ...data.customRecipes];

  return (
    <div className="space-y-2">
      {allRecipes.map((r) => (
        <RecipeCard
          key={r.id}
          recipe={r}
          open={openId === r.id}
          onToggle={() => setOpenId(openId === r.id ? null : r.id)}
          onLog={() =>
            addFood({
              id: crypto.randomUUID(),
              date: todayIso(),
              name: r.name,
              recipeId: r.id,
              servings: 1,
              calories: r.calories,
              fat: r.fat,
              protein: r.protein,
              netCarbs: r.netCarbs,
            })
          }
        />
      ))}
    </div>
  );
}

function RecipeCard({
  recipe: r,
  open,
  onToggle,
  onLog,
}: {
  recipe: Recipe;
  open: boolean;
  onToggle: () => void;
  onLog: () => void;
}) {
  const [logged, setLogged] = useState(false);
  return (
    <section className="card p-4">
      <button onClick={onToggle} className="w-full text-left">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-sm">
            {r.emoji} {r.name}
          </h3>
          <span className="text-muted text-xs">{open ? "▾" : "▸"}</span>
        </div>
        <p className="text-xs text-muted mt-1 tabular-nums">
          {r.netCarbs}g net carbs · {r.calories} cal · {r.protein}g protein ·{" "}
          {r.fat}g fat <span className="opacity-70">/ serving · {r.servings} servings</span>
        </p>
      </button>

      {open && (
        <div className="mt-3 space-y-3">
          <div>
            <p className="text-xs font-black uppercase text-muted mb-1">
              Ingredients (full batch)
            </p>
            <ul className="text-sm space-y-0.5">
              {r.ingredients.map((i) => (
                <li key={i.item}>
                  <span className="text-muted">{i.qty}</span> {i.item}
                </li>
              ))}
            </ul>
          </div>
          {r.instructions && (
            <div>
              <p className="text-xs font-black uppercase text-muted mb-1">Method</p>
              <p className="text-sm">{r.instructions}</p>
            </div>
          )}
          <button
            onClick={() => {
              onLog();
              setLogged(true);
              setTimeout(() => setLogged(false), 1500);
            }}
            className={`w-full rounded-xl py-2.5 font-bold text-sm transition-colors ${
              logged ? "bg-good text-white" : "bg-accent text-white"
            }`}
          >
            {logged ? "Added ✓" : "Log 1 serving today"}
          </button>
        </div>
      )}
    </section>
  );
}

// ---------- Meal prep plan ----------

function PrepTab() {
  const { data, setPlanBatches, toggleGroceryItem } = useApp();
  const weekStart = mondayOf(todayIso());
  const plan = data.mealPlans[weekStart];
  const batches = useMemo(() => plan?.batches ?? {}, [plan]);
  const allRecipes = [...RECIPES, ...data.customRecipes];

  const grocery = useMemo(
    () => buildGroceryList(batches, (id) => getRecipe(id, data.customRecipes)),
    [batches, data.customRecipes]
  );

  const totalServings = Object.entries(batches).reduce((acc, [id, n]) => {
    const r = getRecipe(id, data.customRecipes);
    return acc + (r ? r.servings * n : 0);
  }, 0);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted px-1">
        Week of <b>{shortDate(weekStart)}</b> — pick how many batches of each
        recipe to prep. The grocery list consolidates automatically.
      </p>

      <section className="card p-3 space-y-1">
        {allRecipes.map((r) => {
          const n = batches[r.id] ?? 0;
          return (
            <div key={r.id} className="flex items-center justify-between gap-2 py-1.5 px-1">
              <div className="min-w-0">
                <p className={`text-sm font-medium truncate ${n > 0 ? "" : "text-muted"}`}>
                  {r.emoji} {r.name}
                </p>
                <p className="text-[11px] text-muted">
                  {r.servings} servings/batch · {r.netCarbs}g nc
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  aria-label={`Fewer batches of ${r.name}`}
                  onClick={() => setPlanBatches(weekStart, r.id, n - 1)}
                  disabled={n === 0}
                  className="card w-8 h-8 font-black disabled:opacity-30"
                >
                  −
                </button>
                <span className="w-5 text-center font-black tabular-nums">{n}</span>
                <button
                  aria-label={`More batches of ${r.name}`}
                  onClick={() => setPlanBatches(weekStart, r.id, n + 1)}
                  className="card w-8 h-8 font-black"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {grocery.length > 0 && (
        <section className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-black">🛒 Grocery list</h2>
            <span className="text-xs text-muted font-semibold">
              {totalServings} servings planned
            </span>
          </div>
          <ul className="space-y-0.5">
            {grocery.map((line) => {
              const checked = plan?.checkedItems.includes(line.item) ?? false;
              return (
                <li key={line.item}>
                  {/* div, not button: Checkbox is a button and buttons can't nest */}
                  <div
                    onClick={() => toggleGroceryItem(weekStart, line.item)}
                    className="w-full flex items-center gap-2.5 py-1.5 px-1 rounded-lg active:bg-line/40 text-left cursor-pointer"
                  >
                    <Checkbox
                      size={20}
                      checked={checked}
                      onToggle={() => toggleGroceryItem(weekStart, line.item)}
                      label={line.item}
                    />
                    <span
                      className={`text-sm ${checked ? "line-through text-muted" : ""}`}
                    >
                      {line.item}{" "}
                      <span className="text-muted text-xs">— {line.qty}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
