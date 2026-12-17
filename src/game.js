import { evolutionRecipes } from "./data/evolution-recipes.js";
import { applyEvolution } from "./systems/evolution-transaction.js";
import { huntingRegions } from "./data/hunting-regions.js";
import { bestiary } from "./data/bestiary.js";
import { originalCharacters } from "./data/original-characters.js";
const $=s=>document.querySelector(s);
const state={
 coins:12800,leaves:36,battle:null,
 plants:[
  {id:"pea",name:"黄豆炮妹妹",emoji:"🌱",level:8,hp:86,maxHp:100,attack:18,kind:"木",injured:false},
  {id:"fox",name:"狐狸花",emoji:"🌼",level:6,hp:74,maxHp:90,attack:15,kind:"木",injured:false},
  {id:"mushroom",name:"小猫蘑菇",emoji:"🍄",level:5,hp:58,maxHp:80,attack:13,kind:"暗",injured:false}
 ],
 items:{"狐狸花":1,"魔法黑丝":1,"百合花瓣":0,"合金矿石":0},
 log:["营地整备完毕。选择狩猎场，开始今天的冒险。"]
};
const recipes=evolutionRecipes;
const archivalAssets=[{name:"红唇花",era:"2011官方角色原画",url:"https://pvz.youkia.com/uploadimg/13051682421338739399.jpg",note:"后期官方角色原画，不冒充2010初版。"},{name:"植物阵营宣传原画",era:"2011官方宣传图",url:"https://pvz.youkia.com/uploadimg/13055150141675596632.jpg",note:"用于核对Youkia原版美术风格。"},{name:"南瓜夜战场景",era:"2010原版游戏截图",url:"https://pvz.youkia.com/uploadimg/image/pvz%20ol/12760045031293901936.jpg",note:"Youkia原版夜间僵尸洞场景。"},{name:"进化工作台",era:"2010原版系统截图",url:"https://www.youkia.com/attach/album/44/431017/b/1277464977509.jpg",note:"用于核对原版合成界面布局。"}];
const enemies=huntingRegions.flatMap(region=>region.encounters.map(e=>({...e,regionName:region.name,chapter:region.chapter,terrain:region.terrain})));
function updateResources(){$("#coins").textContent=state.coins.toLocaleString("zh-CN");$("#leaves").textContent=state.leaves;}
function renderRoster(){$("#roster").innerHTML=state.plants.map(p=>`<div class="plant-card"><div class="plant-face">${p.emoji}</div><b>${p.name}</b><small>Lv.${p.level} · ${p.kind}系</small></div>`).join("");}
function bindActions(root=document){root.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>action(b.dataset.action,b.dataset.id)));}
function showScreen(name){
 const layer=$("#screen-layer");layer.hidden=false;
 const titles={hunt:"狩猎场",plants:"植物仓库",evolve:"合成屋 · 进化工作台",garden:"植物花园",codex:"植物图鉴",market:"道具商店"};
 const render={hunt:huntHtml,plants:plantsHtml,evolve:evolveHtml,garden:gardenHtml,codex:codexHtml,market:marketHtml};
 layer.innerHTML=`<section class="screen-card"><div class="screen-title"><h2>${titles[name]}</h2><button class="close" data-close>×</button></div>${render[name]()}</section>`;
 layer.querySelector("[data-close]").onclick=()=>layer.hidden=true;bindActions(layer);
}
function huntHtml(){return `<div class="archive-scene"><img src="https://pvz.youkia.com/uploadimg/image/pvz%20ol/12760045031293901936.jpg" alt="2010年Youkia原版南瓜夜战场景" loading="lazy"><div><b>原版狩猎场影像</b><small>2010年Youkia游戏截图 · 南瓜夜战/僵尸洞场景</small></div></div><p class="subtle">选择区域进入狩猎。区域和遭遇数据已独立整理；战斗数值与掉落仍属于复刻原创设定，等待原版史料校准。</p><div class="region-grid">${huntingRegions.map((r,i)=>`<article class="region-card region-${r.terrain}"><div class="region-art"><span>${["🌲","🌵","🌘"][i]}</span><small>${r.chapter}</small></div><div class="region-info"><h3>${r.name}</h3><p>${r.description}</p><div class="region-meta"><span>${r.recommendedLevel}</span><span>${r.encounters.length} 个遭遇</span></div>${r.encounters.map(e=>`<button class="action-btn" data-action="start" data-id="${enemies.findIndex(x=>x.id===e.id)}">${e.emoji} ${e.name} · 进入狩猎 →</button>`).join("")}</div></article>`).join("")}</div>`;}
function plantsHtml(){return `<table class="data-table"><thead><tr><th>伙伴</th><th>等级</th><th>生命</th><th>攻击</th><th>属性</th></tr></thead><tbody>${state.plants.map(p=>`<tr><td>${p.emoji} ${p.name}</td><td>Lv.${p.level}</td><td>${p.hp}/${p.maxHp}</td><td>${p.attack}</td><td>${p.kind}</td></tr>`).join("")}</tbody></table><p class="subtle">伙伴状态会在狩猎中变化；受伤伙伴需要在花园恢复。完整阵位、技能和属性克制仍待考据。</p>`;}
function evolveHtml(){return `<div class="evolution-workbench"><aside class="evolution-guide"><h3>植物进化</h3><p>植物达到指定等级，并持有进化素材后，将植物卡与催化剂放入工作台，即可获得新的植物。</p><div class="evolution-guide-art"><img src="https://www.youkia.com/attach/album/44/431017/b/1277464977509.jpg" alt="2010年Youkia原版进化工作台截图" loading="lazy"></div><small>进化后植物等级保持不变（2010年同期攻略记载）。</small><a href="https://www.youkia.com/index.php/news/read?id=117" target="_blank" rel="noreferrer">原版工作台资料 ↗</a></aside><section class="evolution-recipes"><div class="evolution-heading">进化配方列表 <small>已确认路线优先</small></div>${recipes.map((r,i)=>`<article class="evolution-recipe"><div class="evolution-plant"><span>${state.plants.find(p=>p.name===r.from)?.emoji||"🌱"}</span><b>${r.from}</b><small>需求 Lv.${r.level}</small></div><div class="evolution-plus">＋</div><div class="evolution-material"><span>✦</span><b>${r.catalyst}</b><small>× ${r.catalystQuantity}</small></div><div class="evolution-arrow">➜</div><div class="evolution-result"><span>🌺</span><b>${r.to}</b><small>${r.coinCost!==null?r.coinCost+" G":"金币成本未知"}</small></div><button class="action-btn" data-action="evolve" data-id="${i}">进化</button></article>`).join("")}</section><aside class="evolution-roster"><h3>我的植物</h3>${state.plants.map(p=>`<div class="evolution-plant-card"><span>${p.emoji}</span><div><b>${p.name}</b><small>Lv.${p.level} · ${p.kind}系</small><small>HP ${p.hp}/${p.maxHp}</small></div></div>`).join("")}</aside></div>`;}

function gardenHtml(){return `<p class="subtle">受伤的植物可在花园恢复。恢复费用为当前复刻玩法设定。</p>${state.plants.map(p=>`<div class="garden-slot"><div class="plant-face">${p.emoji}</div><div style="flex:1"><b>${p.name}</b><div class="hpbar"><span style="width:${p.hp/p.maxHp*100}%"></span></div><small>${p.hp}/${p.maxHp} HP</small></div><button class="action-btn" data-action="heal" data-id="${p.id}" ${p.hp===p.maxHp?"disabled":""}>恢复 80 金币</button></div>`).join("")}`;}
function codexHtml(){return `<p class="subtle">进化路线来源：Youkia 官方新闻存档《植物合成大揭密》（2010-11-12）。以下原版美术资料按年代与来源标注，未确认原图的角色不以替代图冒充。</p><h3>原版美术资料库</h3><div class="archive-gallery">${archivalAssets.map(a=>`<article class="archive-art-card"><img src="${a.url}" alt="${a.name}" loading="lazy"><div><b>${a.name}</b><small>${a.era}</small><p>${a.note}</p><a href="${a.url}" target="_blank" rel="noreferrer">查看原图 ↗</a></div></article>`).join("")}</div><h3>植物进化路线</h3><table class="data-table"><thead><tr><th>原植物</th><th>进化后</th><th>等级</th><th>材料</th></tr></thead><tbody>${recipes.map(r=>`<tr><td>${r.from}</td><td>${r.to}</td><td>${r.level}</td><td>${r.catalyst}</td></tr>`).join("")}</tbody></table><h3>2010年原版角色名录</h3><p class="subtle">以下名称均可在Youkia同期官方原画/角色故事中核验。旧站文章图片尚未能逐张提取，因此每个角色暂以“原画待提取”展示，不用无关图片冒充立绘。</p><div class="original-character-grid">${originalCharacters.map(c=>`<article class="original-character-card"><div class="character-portrait">${c.portrait&&c.portrait.startsWith("https://")?'<img src="'+c.portrait+'" alt="'+c.name+'" loading="lazy" onerror="this.style.display=\\'none\\';this.nextElementSibling.style.display=\\'grid\\'"><span class="character-fallback" style="display:none">'+(c.side==="植物"?"🌿":"🧟")+"</span>":'<span class="character-fallback">'+(c.side==="植物"?"🌿":"🧟")+"</span>"}</div><div><b>${c.name}</b><small>${c.side} · ${c.era} · ${c.evidence}</small><p>${c.detail}</p><em>${c.portrait&&c.portrait.startsWith("https://")?"同期原画链接已定位 · 加载状态待运行环境验证":"官方角色已核实 / 立绘待提取"}</em></div></article>`).join("")}</div><h3>狩猎怪物档案</h3><div class="bestiary-grid">${bestiary.map(e=>`<article class="bestiary-card"><span>${e.emoji}</span><b>${e.name}</b><small>${e.family}</small><p>${e.description}</p><em>${e.status}</em></article>`).join("")}</div>`;}
function marketHtml(){return `<p class="subtle">营地补给。商店库存属于复刻设定，后续按史料校准。</p><div class="recipe-card"><b>狐狸花素材</b><p class="subtle">进化工作台使用的基础材料</p><button class="action-btn" data-action="buy" data-id="狐狸花">购买 1 个 · 600 金币</button></div><div class="recipe-card"><b>百合花瓣</b><p class="subtle">进化素材</p><button class="action-btn" data-action="buy" data-id="百合花瓣">购买 1 个 · 900 金币</button></div>`;}
function startBattle(index){const e=enemies[index];const first=state.plants.findIndex(p=>p.hp>0);if(!e)return;if(first<0){alert("队伍全员受伤，请先到花园恢复。");return;}state.battle={enemy:{...e},enemyMax:e.hp,plantIndex:first,turn:1,over:false,skillReady:true};drawBattle();}
function drawBattle(){
 const b=state.battle,p=state.plants[b.plantIndex],layer=$("#screen-layer");
 layer.innerHTML=`<section class="screen-card"><div class="screen-title"><h2>狩猎战斗 · 第 ${b.turn} 回合</h2><button class="close" data-close>×</button></div><div class="battle-arena"><div class="battle-side"><div class="battle-sprite">${p.emoji}</div><b>${p.name} · Lv.${p.level}</b><div class="hpbar"><span style="width:${p.hp/p.maxHp*100}%"></span></div><small>HP ${p.hp}/${p.maxHp}</small></div><div class="battle-side"><div class="battle-sprite">${b.enemy.emoji}</div><b>${b.enemy.name}</b><div class="hpbar"><span style="width:${Math.max(0,b.enemy.hp)/b.enemyMax*100}%;background:#bb6951"></span></div><small>HP ${Math.max(0,b.enemy.hp)}/${b.enemyMax}</small></div></div><div class="battle-log">${state.log.slice(-4).join("<br>")}</div><div class="battle-controls"><button class="action-btn" data-action="attack" ${b.over?"disabled":""}>⚔ 普通攻击</button><button class="action-btn" data-action="skill" ${b.over||!b.skillReady?"disabled":""}>✨ 植物技能 ${b.skillReady?"":"（本场已使用）"}</button><button class="action-btn" data-action="retreat" ${b.over?"disabled":""}>撤退</button></div>${b.over?'<button class="primary" data-action="leave">返回狩猎场</button>':""}</section>`;
 layer.querySelector("[data-close]").onclick=()=>{if(b.over){state.battle=null;showScreen("hunt");}else if(confirm("战斗尚未结束，确定撤离吗？")){state.battle=null;showScreen("hunt");}};bindActions(layer);
}
function battleTurn(type){
 const b=state.battle;if(!b||b.over)return;const p=state.plants[b.plantIndex];
 const damage=type==="skill"?Math.round(p.attack*1.8):p.attack;if(type==="skill")b.skillReady=false;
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
 if(type==="buy"){const price=id==="狐狸花"?600:900;if(state.coins<price){alert("金币不足。");return;}state.coins-=price;state.items[id]=(state.items[id]||0)+1;updateResources();showScreen("market");return;}
 if(type==="evolve"){const r=recipes[Number(id)];if(!r)return;const result=applyEvolution({recipe:r,plants:state.plants,inventory:state.items,coins:state.coins});if(!result.ok){alert("暂不能进化：\n"+result.errors.join("\n"));return;}if(!confirm("确认将「"+r.from+"」进化为「"+r.to+"」？\n将消耗 "+r.catalyst+" ×"+r.catalystQuantity+(r.coinCost!==null?" 和 "+r.coinCost+" 金币":"")+"。"))return;state.plants=result.plants;state.items=result.inventory;state.coins=result.coins;state.log.push(r.from+"进化为"+r.to+"。");updateResources();renderRoster();showScreen("plants");}
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-screen]");if(!b)return;const name=b.dataset.screen;if(name==="home"){$("#screen-layer").hidden=true;return;}showScreen(name);document.querySelectorAll(".bottom-nav button").forEach(x=>x.classList.toggle("active",x.dataset.screen===name));});
$("#screen-layer").addEventListener("click",e=>{if(e.target.id==="screen-layer")e.target.hidden=true;});
renderRoster();updateResources();
