import * as PIXI from 'pixi.js';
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
    // 1. 初始化 WebGL 渲染容器
    this.app = new PIXI.Application({
      width: 550,
      height: 550,
      backgroundColor: 0x010207,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true
    });
    document.getElementById(this.containerId).appendChild(this.app.view);

    // 2. 注入核心管理器與系統
    this.em = new EntityManager(this.app);
    this.moveSystem = new MovementSystem();
    this.enemyAiSystem = new EnemyAISystem();
    this.weaponSystem = new WeaponSystem();
    this.collisionSystem = new CollisionSystem();
    this.renderSystem = new RenderSystem();

    // 3. 生產主角
    this.playerEntity = Prefabs.createPlayerBase(this.em, this.playerPos.x, this.playerPos.y);

    // 4. 掛載 PixiJS 主引擎動態時脈心跳
    this.app.ticker.add((delta) => this.gameLoop(delta));
  }

  gameLoop(delta) {
    const now = Date.now();
    const entities = this.em.entities;

    // 分流過濾組件群
    const enemies = entities.filter(e => e.components.EnemyAI);
    const weapons = entities.filter(e => e.components.Weapon);

    // 運作系統邏輯排程
    this.enemyAiSystem.update(enemies, this.playerPos);
    this.weaponSystem.update(weapons, enemies, now, this.em, this.gameState);
    this.moveSystem.update(entities, delta, this.gameState.gameSpeed);
    
    // 處理受傷回呼
    this.collisionSystem.update(this.em, this.gameState, (dmg) => {
      this.handlePlayerDamage(dmg);
    });
    
    this.renderSystem.update(entities);

    // 生產刷怪機制控制
    if (Math.random() < 0.02 * this.gameState.gameSpeed && enemies.length < 12) {
      this.spawnWaveEnemy();
    }

    // 拋出即時事件，供外部 index.html 的主 UI 進行同步重繪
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
    const health = this.playerEntity.components.Health;
    health.hp = Math.max(0, health.hp - dmg);
    
    if (health.hp <= 0) {
      // 觸發量子重置轉生
      this.gameState.talentPoints += Math.floor(this.gameState.currentWave * 0.5);
      this.gameState.currentWave = 1;
      this.gameState.gold = 0;
      this.gameState.exp = 0;
      health.hp = health.maxHp; // 復活
      this.em.clearBattlefield();
    }
  }

  setSpeed(speed) {
    this.gameState.gameSpeed = speed;
  }
}