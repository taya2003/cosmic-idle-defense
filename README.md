# \# 🌌 Cosmic Idle Defense (宇宙放置防禦遊戲)

# 

# \[!\[License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# !\[Version](https://img.shields.io/badge/version-2.0.0--beta-blue)

# !\[Language](https://img.shields.io/badge/language-TypeScript%20%7C%20Node.js-brightgreen)

# 

# 歡迎來到 \*\*Cosmic Idle Defense\*\*！這是一款結合了戰略防禦、豐富天賦樹與全球競爭的宇宙主題放置遊戲。玩家將部署先進的宇宙防禦塔，解鎖毀滅性的技能與武器，抵抗無盡的異星敵軍，並與全球玩家爭奪宇宙霸主的寶座。

# 

# \---

# 

# \## 🛠️ 核心系統功能 (Core Features)

# 

# \### 1. ⚔️ 戰鬥與關卡系統 (Combat \& Stages)

# \* \*\*無盡的宇宙關卡：\*\* 自動推進關卡，每 10 關遭遇一次強大的「星域領主 (Boss)」。

# \* \*\*多樣化敵人：\*\* 包含高速突擊艦、高裝甲母艦及具有特殊護盾的異星生物。

# 

# \### 2. 🔫 武器與技能模組 (Weapons \& Skills)

# \* \*\*武器解鎖與升級：\*\* 雷射砲、軌道轟炸、暗物質引力彈等，各具獨特的攻擊機制（單體高傷、AOE、減速）。

# \* \*\*主動/被動技能：\*\* 玩家可配置主動釋放的冷卻技能（如：超載過載、時空停滯），在關鍵 Boss 戰扭轉乾坤。

# 

# \### 3. 🌲 星際天賦樹 (Talent Tree)

# \* \*\*深度天賦線：\*\* 透過轉生（Ascension）獲得宇宙塵埃，投入龐大的天賦樹中。

# \* \*\*三大派系：\*\* 毀滅（純傷害/暴擊）、防護（護盾/回血/免傷）、時空（放置收益/冷卻縮減/金幣加成）。

# 

# \### 4. 🏆 全球排行榜 (Global Leaderboard)

# \* 基於 Redis 高效架構，即時更新全球玩家的最高關卡與總戰力排行。

# \* 賽季制設計，每季末根據排名發放限定宇宙外觀與貨幣獎勵。

# 

# \### 5. 💎 商業化與收費系統 (Monetization)

# \* \*\*免廣告通行證：\*\* 購買後永久獲得雙倍放置收益與自動釋放技能功能。

# \* \*\*宇宙微交易：\*\* 安全整合 Stripe 金流，提供星鑽充值以加速天賦與武器的解鎖。

# 

# \---

# 

# \## 🏗️ 技術架構 (Architecture)

# 

# 本專案採用前後端分離架構，確保數據安全並防止作弊：

# 

# \* \*\*前端 (Client):\*\* HTML5 / TypeScript / PixiJS (高效能 2D 渲染引擎)

# \* \*\*後端 (Backend):\*\* Node.js (Express) / RESTful API \& WebSocket (即時排行通訊)

# \* \*\*資料庫 (Database):\*\* \* \*\*MongoDB:\*\* 儲存玩家複雜的放置存檔、天賦樹狀態。

# &#x20;   \* \*\*PostgreSQL:\*\* 儲存帳戶數據、儲值訂單流水線。

# &#x20;   \* \*\*Redis:\*\* 驅動全球即時排行榜 (`Sorted Set`)。

# \* \*\*金流整合 (Payment):\*\* Stripe API / PayPal Webhook 驗證。

# 

# \---

# 

# \## 🚀 快速開始 (Getting Started)

# 

# \### 前端本地開發

# 1\. 複製儲存庫：

# &#x20;  ```bash

# &#x20;  git clone \[https://github.com/taya2003/cosmic-idle-defense.git](https://github.com/taya2003/cosmic-idle-defense.git)

# &#x20;  cd cosmic-idle-defense/client

