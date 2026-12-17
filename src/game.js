import { evolutionRecipes } from "./data/evolution-recipes.js";
import { applyEvolution } from "./systems/evolution-transaction.js";
import { huntingRegions } from "./data/hunting-regions.js";
import { bestiary } from "./data/bestiary.js";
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
const enemies = huntingRegions.flatMap(region=>region.encounters.map(encounter=>({...encounter,regionName:region.name,chapter:region.chapter,terrain:region.terrain,recommendedLevel:region.recommendedLevel,description:region.description})));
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
function huntHtml(){return `<p class="subtle">选择区域进入狩猎。每个区域包含独立遭遇与掉落。战斗、掉落数值属于复刻原创设定，等待原版资料校准。</p><div class="region-grid">${huntingRegions.map((region,i)=>`<article class="region-card region-${region.terrain}"><div class="region-art"><span>${["🌲","🌵","🌘"][i]}</span><small>${region.chapter}</small></div><div class="region-info"><h3>${region.name}</h3><p>${region.description}</p><div class="region-meta"><span>${region.recommendedLevel}</span><span>${region.encounters.length} 个遭遇</span></div>${region.encounters.map(e=>`<button class="action-btn" data-action="start" data-id="${enemies.findIndex(x=>x.id===e.id)}">${e.emoji} ${e.name} · 进入狩猎 →</button>`).join("")}</div></article>`).join("")}</div>`;}
function codexHtml(){return `<p class="subtle">早期进化路线档案来源：Youkia 官方新闻存档《植物合成大揭密》（2010-11-12）。怪物图鉴中的当前条目是复刻原创设定，尚未找到足以确认其原版造型的史料。</p><h3>植物进化路线</h3><table class="data-table"><thead><tr><th>原植物</th><th>进化后</th><th>等级</th><th>材料</th></tr></thead><tbody>${recipes.map(r=>`<tr><td>${r.from}</td><td>${r.to}</td><td>${r.level}</td><td>${r.catalyst}</td></tr>`).join("")}</tbody></table><h3>狩猎怪物档案</h3><div class="bestiary-grid">${bestiary.map(e=>`<article class="bestiary-card"><span>${e.emoji}</span><b>${e.name}</b><small>${e.family}</small><p>${e.description}</p><em>${e.status}</em></article>`).join("")}</div>`;}

