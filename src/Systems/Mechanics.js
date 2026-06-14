import { Prefabs } from '../Entities/Prefabs.js';

/**
 * 1. 物理位移系統
 */
export class MovementSystem {
  update(entities, dt, gameSpeed) {
    entities.forEach(e => {
      if (e.components.Position && e.components.Velocity) {
        e.components.Position.x += e.components.Velocity.vx * dt * gameSpeed;
        e.components.Position.y += e.components.Velocity.vy * dt * gameSpeed;
      }
    });
  }
}

/**
 * 2. 異星人敵機 AI 追蹤導航系統
 */
export class EnemyAISystem {
  update(enemies, playerPos) {
    enemies.forEach(e => {
      if (e.components.Position && e.components.Velocity && e.components.EnemyAI) {
        const dx = playerPos.x - e.components.Position.x;
        const dy = playerPos.y - e.components.Position.y;
        const angle = Math.atan2(dy, dx);
        const speed = e.components.EnemyAI.speed;

        e.components.Velocity.vx = Math.cos(angle) * speed;
        e.components.Velocity.vy = Math.sin(angle) * speed;
      }
    });
  }
}

/**
 * 3. 武器自動探測與射擊系統
 */
export class WeaponSystem {
  update(weapons, enemies, now, em, gameState) {
    weapons.forEach(w => {
      const weapon = w.components.Weapon;
      const pos = w.components.Position;
      
      // 計算加成後的攻速門檻
      const spdBonus = 1 + (gameState.skills.spdMult.level * 0.1);
      const interval = 1000 / (weapon.fireRate * spdBonus);

      if (now - weapon.lastShot >= interval / gameState.gameSpeed) {
        // 鎖定戰場上最近的敵人
        let closestEnemy = null;
        let minDist = Infinity;
        
        enemies.forEach(en => {
          const dist = Math.hypot(en.components.Position.x - pos.x, en.components.Position.y - pos.y);
          if (dist < minDist) {
            minDist = dist;
            closestEnemy = en;
          }
        });

        if (closestEnemy) {
          const dmgBonus = 1 + (gameState.skills.atkMult.level * 0.2);
          const finalDmg = Math.round(weapon.damage * dmgBonus);
          
          // 呼叫工廠發射
          Prefabs.createPlasmaBullet(
            em, 
            pos.x, pos.y, 
            closestEnemy.components.Position.x, closestEnemy.components.Position.y, 
            finalDmg
          );
          weapon.lastShot = now;
        }
      }
    });
  }
}

/**
 * 4. 戰場動態邊界與巨量射彈碰撞系統
 */
export class CollisionSystem {
  update(em, gameState, onPlayerDamage) {
    const entities = em.entities;
    const bullets = entities.filter(e => e.components.Bullet);
    const enemies = entities.filter(e => e.components.EnemyAI);
    const player = entities.find(e => e.components.Weapon && e.components.Health);

    // A. 子彈 vs 敵人碰撞
    bullets.forEach(b => {
      const bPos = b.components.Position;
      
      // 順便做邊界檢查出界銷毀
      if (bPos.x < 0 || bPos.x > 550 || bPos.y < 0 || bPos.y > 550) {
        em.destroyEntity(b.id);
        return;
      }

      enemies.forEach(en => {
        const enPos = en.components.Position;
        const dist = Math.hypot(bPos.x - enPos.x, bPos.y - enPos.y);
        
        if (dist < 15) { // 擊中半徑
          en.components.Health.hp -= b.components.Bullet.damage;
          em.destroyEntity(b.id); // 扣彈

          if (en.components.Health.hp <= 0) {
            // 結算獎勵
            const rwd = en.components.Reward;
            gameState.gold += rwd.gold;
            gameState.exp += rwd.exp;
            
            // 升級公式檢測
            if (gameState.exp >= gameState.expNeeded) {
              gameState.exp -= gameState.expNeeded;
              gameState.level++;
              gameState.statPoints += 4;
              gameState.expNeeded = Math.round(gameState.expNeeded * 1.25 + 85);
            }
            em.destroyEntity(en.id);
          }
        }
      });
    });

    // B. 敵人 vs 玩家基地衝撞
    if (player) {
      const pPos = player.components.Position;
      enemies.forEach(en => {
        const enPos = en.components.Position;
        const dist = Math.hypot(pPos.x - enPos.x, pPos.y - enPos.y);
        
        if (dist < 25) { // 基地防禦半徑
          em.destroyEntity(en.id);
          onPlayerDamage(10); // 固定衝撞受損 10 點
        }
      });
    }
  }
}

/**
 * 5. WebGL 渲染同步繪圖更新系統
 */
export class RenderSystem {
  update(entities) {
    entities.forEach(e => {
      if (e.components.Position && e.components.Renderable) {
        e.components.Renderable.sprite.x = e.components.Position.x;
        e.components.Renderable.sprite.y = e.components.Position.y;
      }
    });
  }
}