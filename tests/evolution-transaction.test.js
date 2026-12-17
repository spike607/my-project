import test from "node:test";
import assert from "node:assert/strict";
import {evolutionRecipes} from "../src/data/evolution-recipes.js";
import {inspectEvolution,applyEvolution} from "../src/systems/evolution-transaction.js";
const recipe=evolutionRecipes.find(r=>r.id==="2010-pea-sister-foxflower");
const plant={id:"pea",name:"黄豆炮妹妹",level:8,hp:43,maxHp:100,attack:18};
test("first documented 2010 recipe can be inspected when requirements exist",()=>{
 const result=inspectEvolution({recipe,plants:[plant],inventory:{"狐狸花":1},coins:5000});
 assert.equal(result.ok,true);
});
test("missing catalyst blocks evolution without changing input objects",()=>{
 const inventory={"狐狸花":0};
 const result=applyEvolution({recipe,plants:[plant],inventory,coins:5000});
 assert.equal(result.ok,false);
 assert.equal(plant.name,"黄豆炮妹妹");
 assert.equal(inventory["狐狸花"],0);
});
test("successful evolution consumes the documented material and 4800 coins without inventing stat gains",()=>{
 const result=applyEvolution({recipe,plants:[plant],inventory:{"狐狸花":1},coins:5000});
 assert.equal(result.ok,true);
 assert.equal(result.plants[0].name,"小狐花");
 assert.equal(result.inventory["狐狸花"],0);
 assert.equal(result.coins,200);
 assert.equal(result.plants[0].hp,43);
});
test("recipe with unknown coin cost does not invent a cost",()=>{
 const unknownCost=evolutionRecipes.find(r=>r.id==="2010-pea-punk");
 const p={...plant,name:"黄豆炮",level:8};
 const result=applyEvolution({recipe:unknownCost,plants:[p],inventory:{"魔法黑丝":1},coins:1});
 assert.equal(result.ok,true);
 assert.equal(result.coins,1);
});
