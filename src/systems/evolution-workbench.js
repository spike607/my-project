/**
 * Evolution workbench domain service.
 *
 * Pure validation/planning helpers for the 2.8.x game adapter.
 * This module deliberately does not read/write localStorage and does not
 * mutate the save object. The caller remains responsible for committing a
 * validated plan through the existing save pipeline.
 */

export const EvolutionError = Object.freeze({
  RECIPE_NOT_FOUND: "recipe-not-found",
  PLANT_NOT_OWNED: "plant-not-owned",
  WRONG_PLANT: "wrong-plant",
  LEVEL_TOO_LOW: "level-too-low",
  PLANT_BUSY: "plant-busy",
  MATERIAL_SHORTAGE: "material-shortage",
  COIN_SHORTAGE: "coin-shortage",
  UNVERIFIED_RECIPE: "unverified-recipe",
});

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function inspectEvolution({ recipe, plant, inventory = {}, coins = 0, busy = false }) {
  const reasons = [];
  if (!recipe) reasons.push(EvolutionError.RECIPE_NOT_FOUND);
  if (!plant) reasons.push(EvolutionError.PLANT_NOT_OWNED);

  if (recipe && plant) {
    if (plant.id !== recipe.from) reasons.push(EvolutionError.WRONG_PLANT);
    if (!Number.isFinite(plant.level) || plant.level < recipe.level) {
      reasons.push(EvolutionError.LEVEL_TOO_LOW);
    }
    if (busy) reasons.push(EvolutionError.PLANT_BUSY);
  }

  if (recipe) {
    if (recipe.executable === false || recipe.evidence === "later-community") {
      reasons.push(EvolutionError.UNVERIFIED_RECIPE);
    }
    for (const [itemId, quantity] of Object.entries(recipe.materials || {})) {
      if (!Number.isFinite(quantity) || quantity < 0 || (inventory[itemId] || 0) < quantity) {
        reasons.push(EvolutionError.MATERIAL_SHORTAGE);
        break;
      }
    }
    if (recipe.coinCost != null && coins < recipe.coinCost) {
      reasons.push(EvolutionError.COIN_SHORTAGE);
    }
  }

  return Object.freeze({
    canEvolve: reasons.length === 0,
    reasons: Object.freeze([...new Set(reasons)]),
  });
}

/**
 * Build a deterministic, non-mutating transaction description.
 * hpRatio is retained so the host adapter can preserve the plant's health
 * percentage when max HP changes after evolution.
 */
export function createEvolutionPlan({ recipe, plant, inventory = {}, coins = 0, busy = false, currentMaxHp = 1 }) {
  const inspection = inspectEvolution({ recipe, plant, inventory, coins, busy });
  if (!inspection.canEvolve) {
    return Object.freeze({ ok: false, reasons: inspection.reasons });
  }

  const hpRatio = clamp(
    Number.isFinite(plant.hp) ? plant.hp / Math.max(1, currentMaxHp) : 1,
    0,
    1,
  );

  return Object.freeze({
    ok: true,
    recipeId: recipe.id,
    plantUid: plant.uid,
    from: recipe.from,
    to: recipe.to,
    level: plant.level,
    hpRatio,
    coinCost: recipe.coinCost || 0,
    materials: Object.freeze({ ...(recipe.materials || {}) }),
    preserve: Object.freeze({
      uid: true,
      level: true,
      saveSchema: true,
      saveKey: "pvzol_remake_save_v1",
    }),
  });
}

/**
 * Apply a plan to detached copies only. This is intended for unit tests,
 * previews and adapters; it never persists data and never mutates arguments.
 */
export function applyEvolutionPlan({ plan, plant, inventory = {}, coins = 0, nextMaxHp }) {
  if (!plan || !plan.ok) return { ok: false, reason: "invalid-plan" };
  if (!plant || plant.uid !== plan.plantUid || plant.id !== plan.from) {
    return { ok: false, reason: "plant-changed" };
  }

  const nextInventory = { ...inventory };
  for (const [itemId, quantity] of Object.entries(plan.materials)) {
    if ((nextInventory[itemId] || 0) < quantity) return { ok: false, reason: "inventory-changed" };
    nextInventory[itemId] -= quantity;
  }
  if (coins < plan.coinCost) return { ok: false, reason: "coins-changed" };

  const evolvedPlant = {
    ...plant,
    id: plan.to,
    level: plan.level,
    xp: 0,
    hp: Math.round(Math.max(1, nextMaxHp || plant.hp || 1) * plan.hpRatio),
  };

  return {
    ok: true,
    plant: evolvedPlant,
    inventory: nextInventory,
    coins: coins - plan.coinCost,
  };
}
