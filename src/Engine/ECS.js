/**
 * 極簡高效的 ECS 核心系統
 */

// 1. 組件庫 (Components Registry) - 統一存放所有純數據結構
export const Components = {
  Position: (x, y) => ({ x, y }),
  Velocity: (vx, vy) => ({ vx, vy }),
  Health: (hp, maxHp) => ({ hp, maxHp }),
  Shield: (shield, maxShield) => ({ shield, maxShield }),
  Renderable: (displayObject) => ({ sprite: displayObject }),
  EnemyAI: (speed, type = 'scout', shape = 'triangle') => ({ speed, type, shape }),
  Weapon: (fireRate, lastShot = 0, damage = 10) => ({ fireRate, lastShot, damage }),
  Bullet: (damage) => ({ damage }),
  Reward: (gold, exp) => ({ gold, exp })
};

// 2. 實體管理器 (Entity Manager)
export class EntityManager {
  constructor(app) {
    this.app = app; // 綁定 PixiJS Application
    this.entities = [];
    this.nextEntityId = 0;
  }

  /**
   * 創建一個全新空實體
   */
  createEntity() {
    const id = this.nextEntityId++;
    const entity = { id, components: {} };
    this.entities.push(entity);
    return entity;
  }

  /**
   * 安全銷毀實體，並自動清理 WebGL 渲染快取
   */
  destroyEntity(entityId) {
    const index = this.entities.findIndex(e => e.id === entityId);
    if (index !== -1) {
      const entity = this.entities[index];
      // 如果實體身上帶有 PixiJS 的渲染物件，將其從舞台（Stage）中徹底拔除
      if (entity.components.Renderable && entity.components.Renderable.sprite) {
        this.app.stage.removeChild(entity.components.Renderable.sprite);
        entity.components.Renderable.sprite.destroy({ children: true });
      }
      this.entities.splice(index, 1);
    }
  }

  /**
   * 清除戰場上除主角外的所有實體（用於轉生/初始化）
   */
  clearBattlefield() {
    // 倒序刪除避免 Index 偏移失效
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const entity = this.entities[i];
      if (!entity.components.Weapon) { // 保留有武器的主角基地
        this.destroyEntity(entity.id);
      }
    }
  }
}