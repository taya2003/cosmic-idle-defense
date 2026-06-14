/**
 * 玩家全域經營狀態組件 (v2.0-Alpha 數據綁定加強版)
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

  // 1. 基礎屬性武裝配點 (每升一級獲得 4 點)
  attributes: {
    maxHp: { name: "裝甲最大厚度", value: 100, step: 25, points: 0, icon: "🛡️", desc: "強化底層鋼甲以承受更劇烈的直接衝撞能力上限。" },
    hpRegen: { name: "裝甲納米維修", value: 1.0, step: 0.6, points: 0, icon: "🔧", desc: "底層常駐納米機器人每秒自動黏合恢復受損裝甲量。" },
    baseShield: { name: "磁能護盾電容", value: 50, step: 20, points: 0, icon: "🧲", desc: "擴大外圈磁能護盾的最大蓄能上限，敵機撞擊首選擋箭牌。" },
    atkPower: { name: "星能等離子炮", value: 10, step: 4, points: 0, icon: "⚡", desc: "提高粒子主炮的基礎裂解威力，使每一次命中都更致命。" }
  },

  // 2. 每次轉生重置的晶元科研技能 (使用金幣升級)
  skills: {
    atkMult: { name: "能束頻寬增幅", level: 0, baseCost: 15, costGrowth: 1.35, desc: "使粒子突擊炮基礎威力提升 +20% (加法運算)。" },
    spdMult: { name: "超重發電機超載", level: 0, baseCost: 25, costGrowth: 1.4, desc: "主炮充能超頻，每次提升提高 +10% 武器發射速率。" },
    goldGain: { name: "晶元磁力牽引", level: 0, baseCost: 10, costGrowth: 1.3, desc: "粒子磁塵捕捉！擊敗敵機獲得的金幣加成 +20%。" }
  },

  // 3. 永久保留的轉生高維天賦 (使用天賦點升級)
  talents: {
    multiShot: { name: "電磁分離多重炮", level: 0, maxLevel: 5, cost: 2, desc: "武器自動感應，允許粒子武器同時鎖定多個不同角度敵機進行發射。" },
    shieldRegen: { name: "星軌微型發電機", level: 0, maxLevel: 5, cost: 3, desc: "顯著加速最外圍防護罩的自給充能。每秒蓄盾效能大幅度提升。" }
  }
};