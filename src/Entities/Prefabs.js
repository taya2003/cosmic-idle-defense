import { Components } from '../Engine/ECS.js';
import * as PIXI from 'pixi.js';

/**
 * 實體組合預設工廠
 */
export const Prefabs = {
  /**
   * 生產玩家中央核心基地
   */
  createPlayerBase(em, x, y) {
    const entity = em.createEntity();
    entity.components.Position = Components.Position(x, y);
    entity.components.Weapon = Components.Weapon(2.5, 0, 10); // 每秒射速 2.5, 基礎傷害 10
    entity.components.Health = Components.Health(100, 100);
    entity.components.Shield = Components.Shield(50, 50);

    // PixiJS 高級向量繪製
    const graphic = new PIXI.Graphics();
    graphic.beginFill(0x1e293b);
    graphic.lineStyle(2, 0x0891b2);
    graphic.drawCircle(0, 0, 20); // 基地半徑 20
    graphic.endFill();
    
    // 能源核芯亮點
    graphic.beginFill(0x22d3ee);
    graphic.drawCircle(0, 0, 6);
    graphic.endFill();

    em.app.stage.addChild(graphic);
    entity.components.Renderable = Components.Renderable(graphic);
    return entity;
  },

  /**
   * 生產異星敵機
   */
  createAlienEnemy(em, x, y, wave) {
    const entity = em.createEntity();
    const waveFactor = 1 + (wave - 1) * 0.18;
    
    // 隨機決定兵種 (先鋒、菁英、Boss)
    const rand = Math.random() * 100;
    let hp = 15 * waveFactor;
    let speed = 0.8 + Math.random() * 0.4;
    let color = 0x06b6d4;
    let shape = 'triangle';
    let goldReward = Math.round(5 * waveFactor);
    let expReward = Math.round(8 * waveFactor);

    if (rand > 85) { // 菁英兵種
      hp *= 2.5;
      speed *= 0.8;
      color = 0xec4899; // 魅惑粉
      shape = 'square';
      goldReward *= 3;
    }

    entity.components.Position = Components.Position(x, y);
    entity.components.Velocity = Components.Velocity(0, 0);
    entity.components.EnemyAI = Components.EnemyAI(speed, 'scout', shape);
    entity.components.Health = Components.Health(hp, hp);
    entity.components.Reward = Components.Reward(goldReward, expReward);

    // 向量渲染外觀
    const graphic = new PIXI.Graphics();
    graphic.beginFill(color);
    if (shape === 'triangle') {
      graphic.moveTo(0, -8);
      graphic.lineTo(-8, 8);
      graphic.lineTo(8, 8);
    } else {
      graphic.drawRect(-8, -8, 16, 16);
    }
    graphic.endFill();

    em.app.stage.addChild(graphic);
    entity.components.Renderable = Components.Renderable(graphic);
    return entity;
  },

  /**
   * 生產等離子光能彈
   */
  createPlasmaBullet(em, sx, sy, tx, ty, damage) {
    const entity = em.createEntity();
    entity.components.Position = Components.Position(sx, sy);
    
    // 計算彈道物理彈道角度
    const dx = tx - sx;
    const dy = ty - sy;
    const angle = Math.atan2(dy, dx);
    const bulletSpeed = 6.5;

    entity.components.Velocity = Components.Velocity(
      Math.cos(angle) * bulletSpeed,
      Math.sin(angle) * bulletSpeed
    );
    entity.components.Bullet = Components.Bullet(damage);

    // 光彈外觀
    const graphic = new PIXI.Graphics();
    graphic.beginFill(0x22d3ee);
    graphic.drawCircle(0, 0, 4);
    graphic.endFill();

    em.app.stage.addChild(graphic);
    entity.components.Renderable = Components.Renderable(graphic);
    return entity;
  }
};