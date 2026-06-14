/**
 * 玩家全域經營狀態組件 (可用於 LocalStorage 存檔序列化)
 */
export const GameStateModule = {
  gold: 0,
  level: 1,
  exp: 0,
  expNeeded: 100,
  statPoints: 0,
  talentPoints: 0,
  currentWave: 1,
  maxWave: 1,
  gameSpeed: 1,

  // 每次轉生重置的晶元科研
  skills: {
    atkMult: { name: "能束頻寬增幅", level: 0, baseCost: 15, costGrowth: 1.35 },
    spdMult: { name: "超重發電機超載", level: 0, baseCost: 25, costGrowth: 1.4 }
  },

  // 永久保留的轉生天賦
  talents: {
    multiShot: { name: "電磁分離多重炮", level: 0, maxLevel: 5, cost: 2 },
    shieldRegen: { name: "星軌微型發電機", level: 0, maxLevel: 5, cost: 3 }
  }
};