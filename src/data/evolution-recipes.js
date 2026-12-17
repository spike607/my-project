/**
 * 《植物大战僵尸OL》进化配方资料层
 * 目标基线：2010—2012 Youkia 版本。
 * 未知等级、素材数量或金币成本保持 null，不补造官方数据。
 */
export const EVIDENCE = Object.freeze({
  OFFICIAL: "official",
  OFFICIAL_CLUE: "official-clue",
  CONTEMPORARY_MEDIA: "contemporary-media",
  LATER_COMMUNITY: "later-community",
});

export const evolutionRecipes = Object.freeze([
  {id:"2010-pea-sister-foxflower",from:"黄豆炮妹妹",to:"小狐花",level:6,catalyst:"狐狸花",catalystQuantity:1,coinCost:4800,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"官方明确给出等级、催化素材与 4800 金币。"},
  {id:"2010-pea-punk",from:"黄豆炮",to:"朋克枪手",level:8,catalyst:"魔法黑丝",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-hemlock-lipflower",from:"食人花",to:"红唇花",level:8,catalyst:"美人叶",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-foxflower-lily",from:"小狐花",to:"害羞百合",level:16,catalyst:"百合花瓣",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-punk-lily",from:"朋克枪手",to:"害羞百合",level:20,catalyst:"百合花瓣",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-punk-pirate",from:"朋克枪手",to:"海盗炮手",level:24,catalyst:"加特林",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-lipflower-bigmaw",from:"红唇花",to:"大嘴怪",level:24,catalyst:"强力牛角",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-darkpea-sasuke",from:"黑暗黄豆炮",to:"刺我爱罗",level:16,catalyst:"木叶标志",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
  {id:"2010-darkpea-darkdurian",from:"黑暗黄豆炮",to:"暗黑榴莲",level:28,catalyst:"污染的榴莲",catalystQuantity:1,coinCost:null,evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方《植物合成大揭密》，2010-11-12",note:"金币成本未记载。"},
]);

export const evolutionRouteClues = Object.freeze([
  {id:"2010-bigmaw-double",from:"大嘴怪",to:"双头大嘴怪",evidence:EVIDENCE.OFFICIAL_CLUE,source:"Youkia 官方《重要系统介绍》，2010-11",level:null,catalyst:null,executable:false,note:"官方确认形态关系；等级与素材未公开。"},
  {id:"2010-narcissus-1",from:"小猫蘑菇",to:"寂寞水仙",evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方水仙系更新预告，2010-12-13",level:null,catalyst:null,executable:false,note:"路线确认；逐阶素材未列明。"},
  {id:"2010-narcissus-2",from:"寂寞水仙",to:"冰蓝水仙",evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方水仙系更新预告，2010-12-13",level:null,catalyst:null,executable:false,note:"路线确认；逐阶素材未列明。"},
  {id:"2010-narcissus-3",from:"冰蓝水仙",to:"玄冰水仙",evidence:EVIDENCE.OFFICIAL,source:"Youkia 官方水仙系更新预告，2010-12-13",level:null,catalyst:null,executable:false,note:"路线确认；逐阶素材未列明。"},
  {id:"2011-darkpea-hedgehog",from:"黑暗黄豆炮",to:"刺猬坦克",evidence:EVIDENCE.OFFICIAL_CLUE,source:"Youkia 官方更新公告，2011-04-20",level:null,catalyst:"合金炮管",catalystQuantity:null,executable:false,note:"形态与素材线索明确；等级和数量待核实。"},
  {id:"2011-hedgehog-spike",from:"刺猬坦克",to:"尖刺战车",evidence:EVIDENCE.OFFICIAL_CLUE,source:"Youkia 官方更新公告，2011-04-20",level:null,catalyst:"尖刺铁球",catalystQuantity:null,executable:false,note:"路线线索明确；逐阶等级和数量待核实。"},
  {id:"2010-goku-super1",from:"悟空射手炮",to:"超一悟空",evidence:EVIDENCE.CONTEMPORARY_MEDIA,source:"17173 同期媒体报道，2010-11-16",level:null,catalyst:"二星龙珠",catalystQuantity:null,executable:false,note:"同期媒体记录分支和素材；等级待核实。"},
  {id:"2010-goku-banana",from:"悟空射手炮",to:"雷鸣香蕉",evidence:EVIDENCE.CONTEMPORARY_MEDIA,source:"17173 同期媒体报道，2010-11-16",level:null,catalyst:"闪电香蕉",catalystQuantity:null,executable:false,note:"同期媒体记录分支和素材；等级待核实。"},
  {id:"2010-pumpkin-lotus",from:"火焰南瓜王",to:"莲花跑车",evidence:EVIDENCE.CONTEMPORARY_MEDIA,source:"17173 同期媒体报道，2010-11-16",level:null,catalyst:"莲蓬炮筒",catalystQuantity:null,executable:false,note:"旧版路线名称，不与后期莲花战车路线混同。"},
  {id:"2010-pumpkin-whirlwind",from:"火焰南瓜王",to:"旋风忍者",evidence:EVIDENCE.CONTEMPORARY_MEDIA,source:"17173 同期媒体报道，2010-11-16",level:null,catalyst:"螺旋松果",catalystQuantity:null,executable:false,note:"旧版路线名称；后期版本存在不同归属。"},
]);

export function getRecipesFrom(plantName) {
  return evolutionRecipes.filter((recipe) => recipe.from === plantName);
}

export function getEvolutionEvidence(from, to) {
  return [...evolutionRecipes, ...evolutionRouteClues].filter((item) => item.from === from && item.to === to);
}

export function canExecuteRecipe(recipe) {
  return Boolean(recipe && recipe.evidence === EVIDENCE.OFFICIAL &&
    Number.isInteger(recipe.level) && typeof recipe.catalyst === "string" &&
    Number.isInteger(recipe.catalystQuantity));
}
