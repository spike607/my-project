// Phaser 3 battle presentation for the 2010-era turn-based hunting loop.
// Figures remain clearly-labelled reconstruction stand-ins until individual Youkia artwork is recovered.
const PHASER_URL = "https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.esm.js";
let activeGame = null;

export async function mountBattleScene(host, snapshot) {
  if (activeGame) { activeGame.destroy(true); activeGame = null; }
  const Phaser = await import(PHASER_URL);
  if (!host.isConnected) return null;
  class HuntingBattleScene extends Phaser.Scene {
    constructor(){ super("HuntingBattleScene"); }
    create(){
      const w=this.scale.width,h=this.scale.height;
      this.cameras.main.setBackgroundColor("#b9d49b");
      const bg=this.add.graphics();
      bg.fillGradientStyle(0xb8d4a5,0xb8d4a5,0xe6dfad,0xe6dfad,1).fillRect(0,0,w,h);
      bg.fillStyle(0xd8d8a3,1).fillEllipse(w*.25,h*.42,w*.8,h*.45);
      bg.fillStyle(0x91ad70,1).fillEllipse(w*.83,h*.55,w*.72,h*.48);
      bg.fillStyle(0x78965b,1).fillRect(0,h*.72,w,h*.28);
      bg.fillStyle(0x637c4d,1).fillEllipse(w*.78,h*.67,w*.28,h*.32);
      bg.fillStyle(0x24392b,1).fillEllipse(w*.78,h*.68,w*.19,h*.22);
      for(let i=0;i<30;i++){const x=(i/29)*w;bg.fillStyle(i%2?0x64874b:0x88a65d,1).fillTriangle(x,h*.76,x+5,h*.69-(i%3)*3,x+12,h*.77);}
      this.add.text(w*.5,10,"僵尸洞窟",{fontFamily:"sans-serif",fontSize:"13px",color:"#354a30",fontStyle:"bold",stroke:"#f7f0d7",strokeThickness:3}).setOrigin(.5,0);
      const allies=snapshot.team.slice(0,3),spacing=Math.min(105,(w*.48)/Math.max(1,allies.length));
      this.actors={plants:new Map(),enemy:null};
      allies.forEach((p,i)=>{const x=w*.17+(i-(allies.length-1)/2)*spacing,y=h*.65;const actor=this.makePlant(x,y,i);this.actors.plants.set(p.uid,actor);this.add.text(x,y+52,p.name,{fontSize:"10px",color:"#263d28",stroke:"#edf0d6",strokeThickness:3}).setOrigin(.5);this.add.text(x,y+65,"Lv."+p.level,{fontSize:"9px",color:"#33452c"}).setOrigin(.5);this.tweens.add({targets:actor,y:y-4,duration:820+i*100,yoyo:true,repeat:-1,ease:"Sine.easeInOut"});});
      const foe=this.makeZombie(w*.78,h*.63);this.actors.enemy=foe;
      this.add.text(w*.78,h*.63+57,snapshot.enemy.name,{fontSize:"11px",color:"#55382d",stroke:"#f7edda",strokeThickness:3}).setOrigin(.5);
      this.tweens.add({targets:foe,angle:1.5,duration:900,yoyo:true,repeat:-1,ease:"Sine.easeInOut"});
      this.drawBar(14,h-18,w*.37,snapshot.team.reduce((n,p)=>n+p.hp,0)/Math.max(1,snapshot.team.reduce((n,p)=>n+p.maxHp,0)),0x6c9e4e);
      this.add.text(14,h-30,"我方",{fontSize:"9px",color:"#2f492d"});
      this.drawBar(w*.62,h-18,w*.34,snapshot.enemyHp/snapshot.enemy.hp,0xb85d45);
      this.add.text(w*.62,h-30,"敌方",{fontSize:"9px",color:"#653a2d"});
      if(snapshot.events && snapshot.events.length)this.playEvents(snapshot.events);
      else this.add.text(w*.5,h*.18,"植物小队准备战斗",{fontSize:"11px",color:"#42583a",stroke:"#f6efd7",strokeThickness:3}).setOrigin(.5);
    }
    drawBar(x,y,width,ratio,color){const g=this.add.graphics();g.fillStyle(0x4b5a3b,1).fillRoundedRect(x,y,width,8,4);g.fillStyle(color,1).fillRoundedRect(x+1,y+1,Math.max(0,(width-2)*Math.max(0,Math.min(1,ratio))),6,3);}
    makePlant(x,y,v){const c=this.add.container(x,y),g=this.add.graphics(),colors=[0xf0c85e,0xe8a65a,0xe6d17c];for(let i=0;i<8;i++){const a=i*Math.PI/4;g.fillStyle(colors[v%3],1).fillEllipse(Math.cos(a)*16,-24+Math.sin(a)*16,17,22);}g.fillStyle(0x8c5c35,1).fillCircle(0,-24,12);g.fillStyle(0xf9edc9,1).fillCircle(-4,-27,2.5).fillCircle(5,-27,2.5);g.lineStyle(5,0x4d8244,1).lineBetween(0,-11,0,23);g.fillStyle(0x64964c,1).fillEllipse(-10,7,23,10).fillEllipse(11,14,22,10);g.fillStyle(0x3b5837,1).fillEllipse(0,26,33,7);c.add(g);return c;}
    makeZombie(x,y){const c=this.add.container(x,y),g=this.add.graphics();g.fillStyle(0x718d5b,1).fillEllipse(0,-28,42,47);g.fillStyle(0x8da36f,1).fillEllipse(0,-53,35,37);g.fillStyle(0xeee2bd,1).fillRoundedRect(-16,-76,32,9,3);g.fillStyle(0x5b6848,1).fillRect(-10,-84,20,9);g.fillStyle(0xf7edcf,1).fillCircle(-7,-57,5).fillCircle(8,-57,5);g.fillStyle(0x302e25,1).fillCircle(-6,-57,2).fillCircle(9,-57,2);g.lineStyle(3,0x493a2d,1).lineBetween(-7,-41,8,-39);g.lineStyle(6,0x596f4b,1).lineBetween(-17,-20,-29,-3).lineBetween(17,-20,29,-5);g.lineStyle(7,0x594a38,1).lineBetween(-9,-6,-12,24).lineBetween(9,-6,13,24);g.fillStyle(0x493c2e,1).fillEllipse(0,27,42,8);c.add(g);return c;}
    playEvents(events){const queue=events.slice();let cursor=0;const next=()=>{if(cursor>=queue.length)return;const ev=queue[cursor++];const plantAttack=ev.type==="plant-attack";const actor=plantAttack?this.actors.plants.get(ev.actorUid):this.actors.enemy;const target=plantAttack?this.actors.enemy:this.actors.plants.get(ev.targetUid);if(!actor||!target){this.time.delayedCall(250,next);return;}const dest={x:target.x,y:target.y-25};this.tweens.add({targets:actor,scale:ev.skill?1.16:1.08,duration:110,yoyo:true,ease:"Quad.easeOut"});const projectile=this.add.circle(actor.x,actor.y-24,ev.skill?9:6,plantAttack?(ev.skill?0xf09b42:0xe8cf70):0x9aa56a,1).setStrokeStyle(2,0x6d5933);this.tweens.add({targets:projectile,x:dest.x,y:dest.y,duration:ev.skill?520:390,ease:"Quad.easeIn",onComplete:()=>{projectile.destroy();const flash=this.add.circle(dest.x,dest.y,ev.skill?19:14,plantAttack?0xf5d46d:0xa7b66d,.8);this.tweens.add({targets:flash,scale:2.2,alpha:0,duration:260,onComplete:()=>flash.destroy()});const originalX=target.x;this.tweens.add({targets:target,x:originalX+(plantAttack?8:-8),duration:65,yoyo:true,repeat:3,onComplete:()=>{target.x=originalX;}});const label=this.add.text(dest.x,dest.y-44,(ev.skill?"技能！ ":"")+"-"+ev.damage,{fontSize:ev.skill?"17px":"15px",fontStyle:"bold",color:"#fff4cf",stroke:"#753c2c",strokeThickness:4}).setOrigin(.5);this.tweens.add({targets:label,y:label.y-30,alpha:0,duration:650,onComplete:()=>label.destroy()});this.time.delayedCall(320,next);}});};this.time.delayedCall(220,next);}
  }
  const width=Math.max(300,Math.floor(host.clientWidth||620));
  activeGame=new Phaser.Game({type:Phaser.AUTO,parent:host,width,height:300,backgroundColor:"#b9d49b",scale:{mode:Phaser.Scale.RESIZE,autoCenter:Phaser.Scale.CENTER_BOTH},render:{antialias:true,pixelArt:false},scene:[HuntingBattleScene]});
  return activeGame;
}
export function destroyBattleScene(){if(activeGame)activeGame.destroy(true);activeGame=null;}