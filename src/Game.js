import { EntityManager } from './Engine/ECS.js';
import { Prefabs } from './Entities/Prefabs.js';
import { GameStateModule } from './Components/Modules.js';
import { 
  MovementSystem, 
  EnemyAISystem, 
  WeaponSystem, 
  CollisionSystem, 
  RenderSystem 
} from './Systems/Mechanics.js';

export class GameLauncher {
  constructor(containerId) {
    this.containerId = containerId;
    this.gameState = { ...GameStateModule };
    this.playerPos = { x: 275, y: 275 };
  }

  init() {
    this.app = new window.PIXI.Application({
      width: 550,
      height: 550,
      backgroundColor: 0x010207,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true
    });
    document.getElementById(this.containerId).appendChild(this.app.view);

    this.em = new EntityManager(this.app);
    this.moveSystem = new MovementSystem();
    this.enemyAiSystem = new EnemyAISystem();
    this.weaponSystem = new WeaponSystem();
    this.collisionSystem = new CollisionSystem();
    this.renderSystem = new RenderSystem();

    this.playerEntity = Prefabs.createPlayerBase(this.em, this.playerPos.x, this.playerPos.y);

    // 初次計算一次屬性
    this.syncPlayerECSAttributes();

    this.app.ticker.add((delta) => this.gameLoop(delta));
  }

  // 【核心新增】：動態計算屬性標示值並即時寫入 ECS 組件
  syncPlayerECSAttributes() {
    if (!this.playerEntity) return;

    // A. 計算最大生命值
    const maxHp = this.gameState.attributes.maxHp.value + (this.gameState.attributes.maxHp.points * this.gameState.attributes.maxHp.step);
    this.playerEntity.components.Health.maxHp = maxHp;

    // B. 計算最大護盾值
    const maxShield = this.gameState.attributes.baseShield.value + (this.gameState.attributes.baseShield.points * this.gameState.attributes.baseShield.step);
    this.playerEntity.components.Shield.maxShield = maxShield;

    // C. 計算武器攻擊力 (基礎等離子 + 屬性點 + 科研技能加成)
    const attrAtk = this.gameState.attributes.atkPower.value + (this.gameState.attributes.atkPower.points * this.gameState.attributes.atkPower.step);
    const skillBonus = 1 + (this.gameState.skills.atkMult.level * 0.2); // 每級 +20%
    this.playerEntity.components.Weapon.damage = Math.round(attrAtk * skillBonus);
  }

  // 【核心新增】：前端玩家屬性分配點數
  allocateStatPoint(key) {
    if (this.gameState.statPoints > 0) {
      this.gameState.statPoints--;
      this.gameState.attributes[key].points++;
      this.syncPlayerECSAttributes();
    }
  }

  // 【核心新增】：金幣技能科研升級
  upgradeSkill(key) {
    const skill = this.gameState.skills[key];
    const cost = Math.round(skill.baseCost * Math.pow(skill.costGrowth, skill.level));
    if (this.gameState.gold >= cost) {
      this.gameState.gold -= cost;
      skill.level++;
      this.syncPlayerECSAttributes();
    }
  }

  // 【核心新增】：永久天賦解鎖分配
  upgradeTalent(key) {
    const talent = this.gameState.talents[key];
    if (this.gameState.talentPoints >= talent.cost && talent.level < talent.maxLevel) {
      this.gameState.talentPoints -= talent.cost;
      talent.level++;
      this.syncPlayerECSAttributes();
    }
  }

  gameLoop(delta) {
    const now = Date.now();
    const entities = this.em.entities;

    const enemies = entities.filter(e => e.components.EnemyAI);
    const weapons = entities.filter(e => e.components.Weapon);

    this.enemyAiSystem.update(enemies, this.playerPos);
    this.weaponSystem.update(weapons, enemies, now, this.em, this.gameState);
    this.moveSystem.update(entities, delta, this.gameState.gameSpeed);
    
    // 金幣獲得加成公式 Hook
    this.collisionSystem.update(this.em, this.gameState, (dmg) => {
      this.handlePlayerDamage(dmg);
    });
    
    this.renderSystem.update(entities);

    if (Math.random() < 0.02 * this.gameState.gameSpeed && enemies.length < 12) {
      this.spawnWaveEnemy();
    }

    if (this.onStateUpdate) this.onStateUpdate(this.gameState);
  }

  spawnWaveEnemy() {
    const edge = Math.floor(Math.random() * 4);
    let x, y;
    if (edge === 0) { x = Math.random() * 550; y = -10; }
    else if (edge === 1) { x = 560; y = Math.random() * 550; }
    else if (edge === 2) { x = Math.random() * 550; y = 560; }
    else { x = -10; y = Math.random() * 550; }

    Prefabs.createAlienEnemy(this.em, x, y, this.gameState.currentWave);
  }

  handlePlayerDamage(dmg) {
    if (!this.playerEntity || !this.playerEntity.components.Health) return;
    const health = this.playerEntity.components.Health;
    health.hp = Math.max(0, health.hp - dmg);
    
    if (health.hp <= 0) {
      // 轉生折抵天賦點
      this.gameState.talentPoints += Math.floor(this.gameState.currentWave * 0.5);
      this.gameState.currentWave = 1;
      this.gameState.gold = 0;
      this.gameState.exp = 0;
      health.hp = health.maxHp;
      this.em.clearBattlefield();
    }
  }

  setSpeed(speed) {
    this.gameState.gameSpeed = speed;
  }
}