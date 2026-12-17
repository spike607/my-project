/**
 * World content pack for the 2010–2012 Youkia-era 《植物大战僵尸OL》 reconstruction.
 * Historical names/systems are separated from invented encounter balance and rewards.
 */
export const WORLD_REGIONS = Object.freeze([
 {id:"forest",name:"新手森林",chapter:"第一章",level:1,terrain:"forest",historical:"狩猎场洞窟",encounters:["forest-imp","pea-zombie","cone-zombie"]},
 {id:"thicket",name:"荆棘林地",chapter:"第一章",level:5,terrain:"thorns",encounters:["thorn-beast","bucket-zombie","raven-zombie"]},
 {id:"night",name:"暗夜狩猎场",chapter:"特别区域",level:10,terrain:"night",historical:"2010-12 官方暗夜狩猎场更新",encounters:["night-imp","grave-zombie","dark-treant"]},
 {id:"swamp",name:"腐沼洞窟",chapter:"第二章",level:14,terrain:"swamp",encounters:["bog-zombie","toxic-snail","marsh-guard"]},
 {id:"ruins",name:"古代遗迹",chapter:"第三章",level:18,terrain:"ruins",encounters:["stone-zombie","relic-guard","ruin-boss"]},
 {id:"volcano",name:"熔岩洞窟",chapter:"第四章",level:24,terrain:"volcano",encounters:["ember-zombie","magma-beast","volcano-king"]},
 {id:"sky",name:"天空花园",chapter:"特别区域",level:30,terrain:"sky",encounters:["cloud-zombie","storm-bird","sky-guardian"]}
]);
export const WORLD_ENEMIES = Object.freeze([
 ["forest-imp","森林小鬼","👹",48,8,70,"狐狸花",1,"wood"],["pea-zombie","豌豆僵尸","🧟",62,9,85,"魔法黑丝",1,"wood"],["cone-zombie","路障僵尸","🧟‍♂️",88,11,110,"合金矿石",1,"metal"],
 ["thorn-beast","荆棘怪","🌵",105,14,140,"美人叶",1,"wood"],["bucket-zombie","铁桶僵尸","🪣",128,15,165,"合金矿石",2,"metal"],["raven-zombie","乌鸦僵尸","🐦",116,17,175,"木叶标志",1,"wind"],
 ["night-imp","暗夜小鬼","👺",155,19,220,"百合花瓣",1,"dark"],["grave-zombie","墓园僵尸","🧟",185,21,260,"污染的榴莲",1,"dark"],["dark-treant","黑暗树精","🌳",230,24,320,"强力牛角",1,"dark"],
 ["bog-zombie","沼泽僵尸","🧟",280,28,390,"污染的榴莲",2,"water"],["toxic-snail","毒液蜗牛","🐌",310,30,420,"美人叶",2,"water"],["marsh-guard","腐沼守卫","🐊",370,33,480,"合金矿石",2,"water"],
 ["stone-zombie","石像僵尸","🗿",430,38,560,"合金矿石",3,"earth"],["relic-guard","遗迹守卫","🛡️",490,42,630,"强力牛角",2,"earth"],["ruin-boss","远古巨像","👹",620,48,820,"百合花瓣",3,"earth"],
 ["ember-zombie","熔岩僵尸","🔥",690,53,900,"加特林",2,"fire"],["magma-beast","岩浆兽","🐲",780,58,1020,"污染的榴莲",3,"fire"],["volcano-king","火山领主","👑",980,66,1350,"加特林",3,"fire"],
 ["cloud-zombie","云端僵尸","☁️",880,62,1200,"木叶标志",2,"wind"],["storm-bird","雷暴鸟","🦅",960,68,1320,"美人叶",3,"wind"],["sky-guardian","天空守护者","🪽",1180,76,1600,"百合花瓣",3,"wind"]
].map(([id,name,emoji,hp,attack,coins,drop,count,element])=>Object.freeze({id,name,emoji,hp,attack,coins,drop,count,element,level:Math.max(1,Math.ceil(hp/45))})));
export const WORLD_ITEMS = Object.freeze([
 {id:"water",name:"水壶",price:80,kind:"garden"},{id:"fertilizer",name:"肥料",price:120,kind:"garden"},{id:"pot",name:"花盆",price:100,kind:"garden"},
 {id:"challengeBook",name:"狩猎挑战书",price:500,kind:"hunt"},{id:"skillBook",name:"技能学习书",price:1800,kind:"skill"},
 {id:"狐狸花",name:"狐狸花",price:600,kind:"material"},{id:"魔法黑丝",name:"魔法黑丝",price:900,kind:"material"},{id:"百合花瓣",name:"百合花瓣",price:900,kind:"material"},
 {id:"合金矿石",name:"合金矿石",price:1100,kind:"material"},{id:"美人叶",name:"美人叶",price:700,kind:"material"},{id:"加特林",name:"加特林",price:1200,kind:"material"},
 {id:"强力牛角",name:"强力牛角",price:1500,kind:"material"},{id:"木叶标志",name:"木叶标志",price:800,kind:"material"},{id:"污染的榴莲",name:"污染的榴莲",price:1600,kind:"material"}
]);
export const DAILY_TASKS = Object.freeze([
 {id:"hunt-3",name:"清理洞窟",description:"完成3次狩猎",goal:3,reward:{coins:300,xp:40}},
 {id:"care-2",name:"悉心照料",description:"完成2次浇水或施肥",goal:2,reward:{coins:180,xp:35}},
 {id:"evolve-1",name:"新的伙伴",description:"完成1次植物进化",goal:1,reward:{coins:500,xp:80}}
]);
export const TREE_REWARDS = Object.freeze([{coins:500,items:{"百合花瓣":1}},{coins:800,items:{"合金矿石":2}},{coins:1200,items:{"加特林":1}}]);
