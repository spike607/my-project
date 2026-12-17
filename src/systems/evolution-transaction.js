/** Pure, non-mutating validation and transaction helpers for the evolution workbench. */
export function inspectEvolution({recipe,plants,inventory,coins}) {
  if (!recipe) return {ok:false,errors:["配方不存在"]};
  const plant=(plants||[]).find(p=>p.name===recipe.from);
  const errors=[];
  if(!plant) errors.push("未拥有原植物："+recipe.from);
  else if(plant.level<recipe.level) errors.push("等级不足");
  const quantity=recipe.catalystQuantity||1;
  if(((inventory||{})[recipe.catalyst]||0)<quantity) errors.push("进化素材不足："+recipe.catalyst);
  if(recipe.coinCost!==null&&coins<recipe.coinCost) errors.push("金币不足");
  return {ok:errors.length===0,errors,plant:plant||null};
}
export function applyEvolution({recipe,plants,inventory,coins}) {
  const check=inspectEvolution({recipe,plants,inventory,coins});
  if(!check.ok) return {ok:false,errors:check.errors};
  const nextPlants=plants.map(p=>p===check.plant?{...p,name:recipe.to,emoji:"🌺",maxHp:p.maxHp+10,hp:Math.round((p.hp/Math.max(1,p.maxHp))*(p.maxHp+10)),attack:p.attack+4}: {...p});
  const nextInventory={...inventory,[recipe.catalyst]:inventory[recipe.catalyst]-(recipe.catalystQuantity||1)};
  return {ok:true,plants:nextPlants,inventory:nextInventory,coins:recipe.coinCost===null?coins:coins-recipe.coinCost};
}
