// Phaser 3 battle presentation for the 2010-era turn-based hunting loop.
// All figures in this file are explicitly original placeholder drawings, not recovered Youkia artwork.
const PHASER_URL = "https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.esm.js";

let activeGame = null;

export async function mountBattleScene(host, snapshot) {
  if (activeGame) {
    activeGame.destroy(true);
    activeGame = null;
  }

  const Phaser = await import(PHASER_URL);
  if (!host.isConnected) return null;

  class HuntingBattleScene extends Phaser.Scene {
    constructor() {
      super("HuntingBattleScene");
    }

    create() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.cameras.main.setBackgroundColor("#b9d49b");

      // Painted sky, distant hills and a cave: scene is rendered by Phaser, not DOM/CSS.
      const bg = this.add.graphics();
      bg.fillGradientStyle(0xc7dca8, 0xc7dca8, 0xe5e7b5, 0xe5e7b5, 1);
      bg.fillRect(0, 0, w, h);
      bg.fillStyle(0x9cb77b, 1);
      bg.fillEllipse(w * .18, h * .54, w * .58, h * .42);
      bg.fillStyle(0x87a66b, 1);
      bg.fillEllipse(w * .82, h * .55, w * .7, h * .45);
      bg.fillStyle(0x647e50, 1);
      bg.fillEllipse(w * .79, h * .63, w * .26, h * .28);
      bg.fillStyle(0x263d2c, 1);
      bg.fillEllipse(w * .79, h * .66, w * .18, h * .2);
      bg.fillStyle(0x91ae63, 1);
      bg.fillRect(0, h * .7, w, h * .3);
      bg.fillStyle(0x789951, 1);
      for (let i = 0; i < 18; i++) {
        const x = (i / 17) * w;
        bg.fillTriangle(x, h * .73, x + 8, h * .67 - (i % 3) * 5, x + 14, h * .74);
      }

      this.add.text(w * .5, 15, "僵尸洞窟 · 自动回合战斗", {
        fontFamily: "sans-serif", fontSize: "14px", color: "#31462c",
        fontStyle: "bold", stroke: "#f6f0d6", strokeThickness: 3
      }).setOrigin(.5, 0);

      const allies = snapshot.team.slice(0, 3);
      const spacing = Math.min(105, (w * .48) / Math.max(1, allies.length));
      allies.forEach((plant, i) => {
        const x = w * .18 + (i - (allies.length - 1) / 2) * spacing;
        const y = h * .66;
        const actor = this.makePlant(x, y, i);
        this.add.text(x, y + 54, plant.name, {
          fontFamily: "sans-serif", fontSize: "11px", color: "#233d27",
          stroke: "#e9edcf", strokeThickness: 3
        }).setOrigin(.5);
        this.add.text(x, y + 69, `Lv.${plant.level}  ${plant.hp}/${plant.maxHp}`, {
          fontFamily: "sans-serif", fontSize: "9px", color: "#30432b"
        }).setOrigin(.5);
        this.tweens.add({ targets: actor, y: y - 5, duration: 850 + i * 90, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
        if (snapshot.turn > 1) this.time.delayedCall(250 + i * 220, () => this.throwSeed(actor.x, actor.y - 20));
      });

      const foe = this.makeZombie(w * .78, h * .64);
      this.add.text(w * .78, h * .64 + 57, snapshot.enemy.name, {
        fontFamily: "sans-serif", fontSize: "12px", color: "#4a3328",
        stroke: "#f5e6c9", strokeThickness: 3
      }).setOrigin(.5);
      this.add.text(w * .78, h * .64 + 72, `HP ${snapshot.enemyHp}/${snapshot.enemy.maxHp}`, {
        fontFamily: "sans-serif", fontSize: "10px", color: "#65382e"
      }).setOrigin(.5);

      this.tweens.add({ targets: foe, x: foe.x + 3, duration: 1050, yoyo: true, repeat: -1 });
      if (snapshot.turn > 1) {
        this.time.delayedCall(900, () => {
          this.tweens.add({ targets: foe, x: foe.x - 26, duration: 130, yoyo: true, repeat: 1, onComplete: () => {
            const hit = this.add.text(foe.x, foe.y - 65, "受击", {
              fontFamily: "sans-serif", fontSize: "17px", color: "#a43e2d",
              fontStyle: "bold", stroke: "#fff2d4", strokeThickness: 4
            }).setOrigin(.5);
            this.tweens.add({ targets: hit, y: hit.y - 32, alpha: 0, duration: 700, onComplete: () => hit.destroy() });
          }});
        });
      }

      // Turn-order and health bars are painted into the scene to keep the battle readable on phones.
      this.add.text(14, h - 15, "我方", { fontSize: "10px", color: "#29452c" }).setOrigin(0, 1);
      this.drawBar(48, h - 21, w * .34, snapshot.team.reduce((a, p) => a + p.hp, 0) /
        Math.max(1, snapshot.team.reduce((a, p) => a + p.maxHp, 0)), 0x69a34e);
      this.add.text(w - 80, h - 15, "敌方", { fontSize: "10px", color: "#58372d" }).setOrigin(0, 1);
      this.drawBar(w - 48 - w * .2, h - 21, w * .2, snapshot.enemyHp / snapshot.enemy.maxHp, 0xb85d45);
    }

    drawBar(x, y, width, ratio, color) {
      const g = this.add.graphics();
      g.fillStyle(0x5b6145, 1).fillRoundedRect(x, y, width, 9, 4);
      g.fillStyle(color, 1).fillRoundedRect(x + 1, y + 1, Math.max(0, (width - 2) * ratio), 7, 3);
    }

    makePlant(x, y, variant) {
      const c = this.add.container(x, y);
      const g = this.add.graphics();
      const petal = [0xf1c85c, 0xe5a95b, 0xe6c66e][variant % 3];
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        g.fillStyle(petal, 1);
        g.fillEllipse(Math.cos(a) * 17, -24 + Math.sin(a) * 17, 17, 23);
      }
      g.fillStyle(0x8a552d, 1).fillCircle(0, -24, 13);
      g.fillStyle(0xf8e9b1, 1).fillCircle(-4, -27, 2.2).fillCircle(5, -27, 2.2);
      g.lineStyle(5, 0x4f8745, 1).lineBetween(0, -9, 0, 25);
      g.fillStyle(0x60934b, 1).fillEllipse(-10, 8, 23, 10).fillEllipse(11, 15, 23, 10);
      g.fillStyle(0x385b36, 1).fillEllipse(0, 27, 34, 8);
      c.add(g);
      return c;
    }

    makeZombie(x, y) {
      const c = this.add.container(x, y);
      const g = this.add.graphics();
      g.fillStyle(0x6d8d5a, 1).fillEllipse(0, -28, 43, 49);
      g.fillStyle(0x879c68, 1).fillEllipse(0, -53, 36, 38);
      g.fillStyle(0xeee0b6, 1).fillRoundedRect(-17, -76, 34, 10, 3);
      g.fillStyle(0x5c6c48, 1).fillRect(-10, -84, 20, 9);
      g.fillStyle(0xf7edcf, 1).fillCircle(-7, -57, 5).fillCircle(8, -57, 5);
      g.fillStyle(0x322e24, 1).fillCircle(-6, -57, 2).fillCircle(9, -57, 2);
      g.lineStyle(3, 0x493a2d, 1).lineBetween(-7, -41, 8, -39);
      g.lineStyle(6, 0x596f4b, 1).lineBetween(-17, -20, -30, -3).lineBetween(17, -20, 30, -5);
      g.lineStyle(7, 0x594a38, 1).lineBetween(-9, -6, -12, 24).lineBetween(9, -6, 13, 24);
      g.fillStyle(0x493c2e, 1).fillEllipse(0, 27, 42, 8);
      c.add(g);
      return c;
    }

    throwSeed(x, y) {
      const seed = this.add.circle(x, y, 5, 0xd7b64e).setStrokeStyle(1, 0x76552e);
      this.tweens.add({ targets: seed, x: this.scale.width * .72, y: this.scale.height * .48,
        duration: 430, ease: "Quad.easeIn", onComplete: () => {
          const burst = this.add.circle(seed.x, seed.y, 8, 0xf4d36a, .8);
          this.tweens.add({ targets: burst, scale: 2.5, alpha: 0, duration: 260, onComplete: () => burst.destroy() });
          seed.destroy();
        }});
    }
  }

  const width = Math.max(300, Math.floor(host.clientWidth || 620));
  activeGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: host,
    width,
    height: 300,
    backgroundColor: "#b9d49b",
    scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH },
    render: { antialias: true, pixelArt: false },
    scene: [HuntingBattleScene]
  });
  activeGame.scene.start("HuntingBattleScene", snapshot);
  return activeGame;
}

export function destroyBattleScene() {
  if (activeGame) activeGame.destroy(true);
  activeGame = null;
}
