import test from "node:test";
import assert from "node:assert/strict";
import { inspectEvolution, createEvolutionPlan, applyEvolutionPlan, EvolutionError } from "../src/systems/evolution-workbench.js";

const recipe = {
  id: "pea-to-fox",
  from: "pea",
  to: "fox",
  level: 6,
  materials: { foxFlower: 1 },
  coinCost: 4800,
  evidence: "official",
};
const plant = { uid: "p-1", id: "pea", level: 8, hp: 50, xp: 12 };

test("valid recipe can be planned without mutating source state", () => {
  const inventory = { foxFlower: 2 };
  const plan = createEvolutionPlan({ recipe, plant, inventory, coins: 5000, currentMaxHp: 100 });
  assert.equal(plan.ok, true);
  assert.equal(plan.hpRatio, 0.5);
  assert.deepEqual(inventory, { foxFlower: 2 });
  assert.equal(plant.id, "pea");
});

test("rejects missing materials and insufficient coins", () => {
  const result = inspectEvolution({ recipe, plant, inventory: {}, coins: 10 });
  assert.equal(result.canEvolve, false);
  assert.ok(result.reasons.includes(EvolutionError.MATERIAL_SHORTAGE));
  assert.ok(result.reasons.includes(EvolutionError.COIN_SHORTAGE));
});

test("rejects an under-level or wrong plant", () => {
  const low = inspectEvolution({
    recipe,
    plant: { ...plant, level: 2 },
    inventory: { foxFlower: 1 },
    coins: 5000,
  });
  assert.ok(low.reasons.includes(EvolutionError.LEVEL_TOO_LOW));
  const wrong = inspectEvolution({
    recipe,
    plant: { ...plant, id: "other" },
    inventory: { foxFlower: 1 },
    coins: 5000,
  });
  assert.ok(wrong.reasons.includes(EvolutionError.WRONG_PLANT));
});

test("unverified recipes are viewable but not executable", () => {
  const result = inspectEvolution({
    recipe: { ...recipe, executable: false },
    plant,
    inventory: { foxFlower: 1 },
    coins: 5000,
  });
  assert.ok(result.reasons.includes(EvolutionError.UNVERIFIED_RECIPE));
});

test("applies to copies and preserves uid and level", () => {
  const plan = createEvolutionPlan({ recipe, plant, inventory: { foxFlower: 1 }, coins: 5000, currentMaxHp: 100 });
  const result = applyEvolutionPlan({ plan, plant, inventory: { foxFlower: 1 }, coins: 5000, nextMaxHp: 160 });
  assert.equal(result.ok, true);
  assert.equal(result.plant.id, "fox");
  assert.equal(result.plant.uid, "p-1");
  assert.equal(result.plant.level, 8);
  assert.equal(result.plant.hp, 80);
  assert.equal(result.inventory.foxFlower, 0);
  assert.equal(result.coins, 200);
  assert.equal(plant.id, "pea");
});

test("does not apply a stale plan if inventory changed", () => {
  const plan = createEvolutionPlan({ recipe, plant, inventory: { foxFlower: 1 }, coins: 5000, currentMaxHp: 100 });
  const result = applyEvolutionPlan({ plan, plant, inventory: {}, coins: 5000, nextMaxHp: 160 });
  assert.deepEqual(result, { ok: false, reason: "inventory-changed" });
});
