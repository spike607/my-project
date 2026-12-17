import { evolutionRecipes } from "./data/evolution-recipes.js";
import { applyEvolution } from "./systems/evolution-transaction.js";
const $ = (s) => document.querySelector(s);
const state = {
  coins: 12800, leaves: 36, turn: 1, selected: 0, battle: null,
  plants: [
    {id:"pea",name:"黄豆炮妹妹",emoji:"🌱",level:8,hp:86,maxHp:100,attack:18,kind:"木",injured:false},
    {id:"fox",name:"狐狸花",emoji:"🌼",level:6,hp:74,maxHp:90,attack:15,kind:"木",injured:false},
    {id:"mushroom",name:"小猫蘑菇",emoji:"🍄",level:5,hp:58,maxHp:80,attack:13,kind:"暗",injured:false}
  ],
  items: {"狐狸花":1,"魔法黑丝":1,"百合花瓣":0,"合金矿石":0},
  log: ["营地整备完毕。选择狩猎场，开始今天的冒险。"]
};
const recipes = evolutionRecipes;
const enemies = [
  {name:"森林小鬼",emoji:"👹",hp:64,attack:10,reward:120,drop:"狐狸花"},
  {name:"荆棘怪",emoji:"🌵",hp:82,attack:13,reward:180,drop:"魔法黑丝"},
  {name:"黑暗树精",emoji:"🌳",hp:110,attack:16,reward:260,drop:"百合花瓣"}
];
function updateResources(){ $("#coins").textContent=state.coins.toLocaleString("zh-CN");$("#leaves").textContent=state.leaves; }
function renderRoster(){ $("#roster").innerHTML=state.plants.map((p,i)=>`<div class="plant-card"><div class="plant-face">${p.emoji}</div><b>${p.name}</b><small>Lv.${p.level} · ${p.kind}系</small></div>`).join(""); }
function showScreen(name){
 const layer=$("#screen-layer");layer.hidden=false;
 const titles={hunt:"狩猎场",plants:"植物仓库",evolve:"合成屋 · 进化工作台",garden:"植物花园",codex:"植物图鉴",market:"道具商店"};
 let body="";
 if(name==="hunt") body=huntHtml();
 if(name==="plants") body=plantsHtml();
 if(name==="evolve") body=evolveHtml();
 if(name==="garden") body=gardenHtml();
 if(name==="codex") body=codexHtml();
 if(name==="market") body=marketHtml();
 layer.innerHTML=`<section class="screen-card"><div class="screen-title"><h2>${titles[name]||"营地"}</h2><button class="close" data-close>×</button></div>${body}</section>`;
 layer.querySelector("[data-close]").onclick=()=>layer.hidden=true;
 layer.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>action(b.dataset.action,b.dataset.id)));
}
function huntHtml(){return `<p class="subtle">选择一处区域进入狩猎。战斗采用回合制：植物行动后，场上怪物反击。胜利可获得金币与素材。</p><div class="facility-grid" style="margin:12px 0">${enemies.map((e,i)=>`<button class="facility" data-action="start" data-id="${i}"><span class="facility-icon">${e.emoji}</span><span><b>${e.name}</b><small>推荐等级 ${[5,8,12][i]} · 奖励 ${e.reward} 金币</small></span><i>→</i></button>`).join("")}</div><div class="subtle">注：敌人、奖励与战斗数值为本次复刻切片的可玩化设定，非已核实原版数值。</div>`;}
function plantsHtml(){return `<table class="data-table"><thead><tr><th>伙伴</th><th>等级</th><th>生命</th><th>攻击</th><th>属性</th></tr></thead><tbody>${state.plants.map(p=>`<tr><td>${p.emoji} ${p.name}</td><td>Lv.${p.level}</td><td>${p.hp}/${p.maxHp}</td><td>${p.attack}</td><td>${p.kind}</td></tr>`).join("")}</tbody></table><p class="subtle">本切片先实现伙伴状态与狩猎伤势的联动；完整阵位、技能与六系属性克制仍待逐项考据。</p>`;}
function evolveHtml(){return `<p class="subtle">历史资料确认的路线优先展示。当前植物仓库中没有满足条件的植物时，工作台会说明缺少项，不会消耗素材。</p>${recipes.map((r,i)=>`<div class="recipe-card"><div class="recipe-flow">${r.from} <span style="color:#a78b54">→</span> ${r.to} <span class="tag">Lv.${r.level}</span></div><div class="subtle">素材：${r.catalyst} ×${r.catalystQuantity} · ${r.coinCost!==null? r.coinCost+" 金币":"金币成本未核实"}</div><p class="subtle">${r.evidence}</p><button class="action-btn" data-action="evolve" data-id="${i}">检查进化条件</button></div>`).join("")}`;}
function gardenHtml(){return `<p class="subtle">在狩猎场受伤的植物会在这里恢复。花园恢复速度为复刻玩法设定。</p>${state.plants.map(p=>`<div class="garden-slot"><div class="plant-face">${p.emoji}</div><div style="flex:1"><b>${p.name}</b><div class="hpbar"><span style="width:${p.hp/p.maxHp*100}%"></span></div><small>${p.hp}/${p.maxHp} HP</small></div><button class="action-btn" data-action="heal" data-id="${p.id}" ${p.hp===p.maxHp?"disabled":""}>恢复 80 金币</button></div>`).join("")}`;}
function codexHtml(){return `<p class="subtle">早期合成路线档案 · 来源：Youkia 官方新闻存档《植物合成大揭密》（2010-11-12）。以下为目前已整理的部分路线，非完整图鉴。</p><table class="data-table"><thead><tr><th>原植物</th><th>进化后</th><th>等级</th><th>材料</th></tr></thead><tbody>${recipes.map(r=>`<tr><td>${r.from}</td><td>${r.to}</td><td>${r.level}</td><td>${r.catalyst}</td></tr>`).join("")}</tbody></table><p class="subtle">水仙、坦克、鬼椒等后续路线将按年份分层录入，避免把 2011 年后的内容混入 2010 早期。</p>`;}
function marketHtml(){return `<p class="subtle">营地补给。商店库存是本次可玩化设定，后续将依据原版道具与活动资料校准。</p><div class="recipe-card"><b>狐狸花素材</b><p class="subtle">进化工作台使用的基础材料</p><button class="action-btn" data-action="buy" data-id="狐狸花">购买 1 个 · 600 金币</button></div><div class="recipe-card"><b>百合花瓣</b><p class="subtle">进化素材 · 目前可在狩猎场收集</p><button class="action-btn" data-action="buy" data-id="百合花瓣">购买 1 个 · 900 金币</button></div>`;}
function startBattle(index){const e=enemies[index];const first=state.plants.findIndex(p=>p.hp>0);if(first<0){alert("队伍全员受伤，请先到花园恢复。");return;}state.battle={enemy:{...e},enemyMax:e.hp,plantIndex:first,turn:1,over:false,skillReady:true};drawBattle();}
function drawBattle(){
 const b=state.battle,p=state.plants[b.plantIndex];const layer=$("#screen-layer");
 layer.innerHTML=`<section class="screen-card"><div class="screen-title"><h2>狩猎战斗 · 第 ${b.turn} 回合</h2><button class="close" data-close>×</button></div><div class="battle-arena"><div class="battle-side"><div class="battle-sprite">${p.emoji}</div><b>${p.name} · Lv.${p.level}</b><div class="hpbar"><span style="width:${p.hp/p.maxHp*100}%"></span></div><small>HP ${p.hp}/${p.maxHp}</small></div><div class="battle-side"><div class="battle-sprite">${b.enemy.emoji}</div><b>${b.enemy.name}</b><div class="hpbar"><span style="width:${b.enemy.hp/b.enemyMax*100}%;background:#bb6951"></span></div><small>HP ${Math.max(0,b.enemy.hp)}/${b.enemyMax}</small></div></div><div class="battle-log" id="battle-log">${state.log.slice(-3).join("<br>")}</div><div class="battle-controls"><button class="action-btn" data-action="attack" ${b.over?"disabled":""}>⚔ 普通攻击</button><button class="action-btn" data-action="skill" ${b.over||!b.skillReady?"disabled":""}>✨ 植物技能 ${b.skillReady?"":"（冷却）"}</button><button class="action-btn" data-action="retreat" ${b.over?"disabled":""}>撤退</button></div>${b.over?'<button class="primary" data-action="leave">返回狩猎场</button>':""}</section>`;
 layer.querySelector("[data-close]").onclick=()=>{if(state.battle?.over)layer.hidden=true;else if(confirm("战斗尚未结束，确定离开吗？")){state.battle=null;layer.hidden=true;}};
 layer.querySelectorAll("[data-action]").forEach(x=>x.onclick=()=>action(x.dataset.action));
}
function battleTurn(type){
 const b=state.battle,p=state.plants[b.plantIndex];if(!b||b.over)return;
 let damage=type==="skill"?Math.round(p.attack*1.8):p.attack;if(type==="skill")b.skillReady=false;
 b.enemy.hp-=damage;state.log.push(`${p.name}发动${type==="skill"?"技能":"攻击"}，造成 ${damage} 点伤害。`);
 if(b.enemy.hp<=0){b.enemy.hp=0;b.over=true;state.coins+=b.enemy.reward;state.items[b.enemy.drop]=(state.items[b.enemy.drop]||0)+1;state.log.push(`击败${b.enemy.name}！获得 ${b.enemy.reward} 金币和 ${b.enemy.drop} ×1。`);updateResources();renderRoster();drawBattle();return;}
 const retaliation=Math.max(1,b.enemy.attack-Math.floor(p.level/4));p.hp=Math.max(0,p.hp-retaliation);state.log.push(`${b.enemy.name}反击，${p.name}损失 ${retaliation} 点生命。`);
 if(p.hp===0){p.injured=true;state.log.push(`${p.name}暂时失去战斗能力！`);const next=state.plants.findIndex((candidate,i)=>i!==b.plantIndex&&candidate.hp>0);if(next<0){b.over=true;state.log.push("队伍全员无法继续战斗，请到花园恢复。");}else{b.plantIndex=next;state.log.push(state.plants[next].name+"接替出战！");}}
 b.turn++;drawBattle();renderRoster();
}
function action(type,id){
 if(type==="start"){startBattle(Number(id));return;}
 if(type==="attack"||type==="skill"){battleTurn(type);return;}
 if(type==="retreat"){state.battle.over=true;state.log.push("队伍撤离了狩猎场。");drawBattle();return;}
 if(type==="leave"){state.battle=null;showScreen("hunt");return;}
 if(type==="heal"){const p=state.plants.find(x=>x.id===id);if(!p||p.hp===p.maxHp)return;if(state.coins<80){alert("金币不足。");return;}state.coins-=80;p.hp=p.maxHp;p.injured=false;updateResources();showScreen("garden");return;}
 if(type==="buy"){if(state.coins<600){alert("金币不足。");return;}state.coins-=600;state.items[id]=(state.items[id]||0)+1;updateResources();showScreen("market");return;}
 if(type==="evolve"){
  const r=recipes[Number(id)];if(!r)return;
  const result=applyEvolution({recipe:r,plants:state.plants,inventory:state.items,coins:state.coins});
  if(!result.ok){alert("暂不能进化：\\n"+result.errors.join("\\n"));return;}
  if(!confirm("确认将「"+r.from+"」进化为「"+r.to+"」？\\n这将消耗配方要求的素材"+(r.coinCost!==null?"及 "+r.coinCost+" 金币":"")+"。"))return;
  state.plants=result.plants;state.items=result.inventory;state.coins=result.coins;
  state.log.push(r.from+"进化为"+r.to+"。");updateResources();renderRoster();showScreen("plants");
 }
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-screen]");if(!b)return;const name=b.dataset.screen;if(name==="home"){$("#screen-layer").hidden=true;return;}showScreen(name);document.querySelectorAll(".bottom-nav button").forEach(x=>x.classList.toggle("active",x.dataset.screen===name));});
$("#screen-layer").addEventListener("click",e=>{if(e.target.id==="screen-layer")e.target.hidden=true;});
renderRoster();updateResources();
