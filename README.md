# 青岛暮色 · Qingdao Dusk

一款纯 HTML/CSS/JS 的俯视角开放世界 RPG 小游戏，零依赖、离线可玩。黄昏时分漫游青岛海滨，完成主线任务，升级成为青岛通。

A top-down open-world RPG set on Qingdao's seaside at dusk. Pure HTML/CSS/JS, zero dependencies, plays fully offline.

## 主线任务 / Main quest

**点亮青岛六座地标灯火** — 依次探访栈桥、五四广场「五月的风」、八大关、第一海水浴场、小青岛灯塔、啤酒街，每到一处点亮它的灯火光束；同时收集 12 枚贝壳。全部完成结算评级（S/A/B/C）。

**Light the six landmark beacons of Qingdao** — visit Zhanqiao Pier, May Fourth Square, Badaguan, No.1 Bathing Beach, Xiaoqingdao Lighthouse and Beer Street, lighting each beacon, and collect 12 shells. Finish for an S/A/B/C grade.

## 玩法 / How to play

双击 `index.html` 即可开始（无需服务器、无需联网）。Just double-click `index.html`.

| 按键 Key | 作用 Action |
|---|---|
| W A S D / 方向键 / 点击 | 移动 Move |
| Shift | 疾跑 Sprint |
| E | 互动：点亮地标 / 对话 / 钓鱼 / 逛商店 Interact |
| F | 拍照点拍照 Photo |
| 空格 Space | 赶走沙滩螃蟹 Shoo crabs |
| M | 世界地图（点击地标设路标）World map + waypoint |
| Tab | 成就 Achievements |
| Esc | 暂停 / 关闭面板 Pause |

## 内容 / Features

- 开放世界 2600×1700，镜头跟随、小地图、罗盘、**全屏世界地图**（海岸线、道路、地标名、任务/拍照/钓鱼标记、图例、罗盘玫瑰，点击设路线路标）
- **主线任务追踪面板**：六座灯火进度、下一目标、街坊子任务
- **RPG 系统**：等级 + 经验条、生命爱心、体力/精力、海币货币、底部技能栏
- **商店**：啤酒街/海滩摊位用海币买青岛原浆、烤鱿鱼、海凉粉、贝壳纪念品
- **沙滩螃蟹遭遇**：螃蟹会夹人掉精力，空格/点击赶走得海币与经验
- 6 处青岛地标（点亮后有光束与光晕）、12 枚贝壳、6 颗隐藏金海星
- 钓鱼小游戏（5 种渔获含金色锦鲤）、5 处拍照点、3 条 NPC 任务、10 项成就
- NPC 头像对话、连击倍率、黄昏到夜幕循环、最佳成绩存档
- 开始 / 暂停 / 结算评级 / 重新开始，WebAudio 合成音效（可静音）

- Open world 2600×1700 with camera follow, minimap, compass and a **full world-map screen** (coastline, roads, named landmarks, quest/photo/fishing markers, legend, compass rose, click-to-set waypoint)
- **Quest tracker**: six-beacon main quest progress, next objective, side quests
- **RPG systems**: level + XP bar, hearts, stamina/energy, coin currency, bottom action bar
- **Shops**: spend coins on Qingdao beer, grilled squid, sea jelly and shell souvenirs
- **Beach crab encounters**: crabs pinch you; shoo them for coins and XP
- 6 landmarks with lit beacons, 12 shells, 6 hidden golden starfish, fishing mini-game, 5 photo spots, 3 NPC quests, 10 achievements, combo multiplier, dusk-to-night cycle, best-score save

## 技术 / Tech

单文件 `index.html`，Canvas 2D 渲染，无外部字体/CDN/图片，全部图形由代码绘制，音效由 WebAudio 振荡器合成。设计系统由 ui-ux-pro-max / hallmark / oil-ui skills 辅助（游戏侧边栏有插接提示）。

Single-file `index.html`, Canvas 2D, no external assets; all art is code-drawn and all sound is synthesized with WebAudio.

## License

MIT © 2026 Yszm043

## 2.0 升级 / What's new in 2.0

- **视觉**：远景山峦+城市天际线视差层、前景草丛礁石剪影、海面金色日落反射光路+分层波浪/泡沫弧、啤酒街灯串、八大关林荫道、回澜阁双层飞檐、夜幕更深且灯光更亮；UI 面板改实心薄边框，减少玻璃拟态。
- **手感**：相机移动方向预判（lookahead）、点击移动自动吸附到可走点、斜向速度归一化、轴分离碰撞防穿墙/卡死。
- **任务**：追踪面板显示最近未点亮地标的距离与奖励，每 0.5 秒刷新；进度自动存档（localStorage），开始界面可「继续上次漫游」恢复。
- **动态世界**：随机事件（退潮贝壳潮 / 街头艺人 / 迷路游客带路）、渔船靠岸接驳去小青岛、NPC 固定日程路线（夜深回首站）、海鸥入镜拍照额外奖励。
- **音频**：程序化海浪环境音（滤波噪声+LFO）、海鸥鸣、脚步声、拾取/互动/钓鱼水花、夜间氛围 pad；首次交互初始化，暂停菜单可调音量/静音，单一 AudioContext 分组增益。
- **性能**：粒子质量低档同时削减爆发粒子、萤火虫、海面闪光与光路微光，目标 60 FPS。

- **Visuals**: parallax hills/skyline background, foreground grass/rock silhouettes, golden sunset reflection path with layered waves and foam arcs, Beer Street string lights, Badaguan tree-lined avenue, two-tier Huilan Pavilion roof, deeper night with stronger lamps; solid thin-border UI panels.
- **Feel**: camera lookahead, click-to-move snaps to walkable ground, normalized diagonals, axis-separated collision.
- **Quests**: tracker shows distance + reward of the nearest unlit beacon; progress auto-saves and can be resumed from the start screen.
- **Living world**: random events (shell tide, street performer, lost tourist escort), a ferry that docks at the pier and sails you to the lighthouse, NPC schedule routes, seagull-in-frame photo bonus.
- **Audio**: procedural ocean waves, gull cries, footsteps, pickup/interact/fishing sounds, night ambient pad; volume slider + mute in pause.

## 2.1 更新（P0/P1 剩余项 + 互动升级）

- 前 30 秒逐步引导：移动 → E 互动点亮栈桥 → 捡贝壳 → 跟任务面板/金色箭头走，可跳过、完成自动消失；出生即面对栈桥。
- 导航单一数据源：当前目标（最近未点亮地标 → 最近贝壳）同时驱动任务面板、小地图脉冲圈、世界地图目标圈与路线箭头；完成自动切换并提示，地图点击未点亮地标可改目标。
- 存档 v2：版本号 + 数据校验（计数由数组重算）、损坏存档安全清除并提示、进度与最佳纪录分离、暂停菜单可清除存档（二次确认）、关键事件 + 每 8 秒保存（非每帧）。
- 城市记忆卡：点亮六地标各解锁一张（海边相遇/青春与城市/老街时光/夏日记忆/守望归航/夜晚烟火），只触发一次、不阻断走动，收藏册可重温。
- 收藏册（C / 底部「册」）：贝壳 12、金海星 6、城市记忆 6、拍照点 5，未收集显示剪影与地点提示。
- 互动升级：最近可互动对象头顶浮动提示（图标徽章 + 按键 + 动作名）+ 地面高亮脉冲圈；NPC 对话三选项（打听消息/聊聊青岛/告别，键盘 1/2/3，奖励只发一次）；长按 E 抛竿钓鱼、长按 F 对焦拍照（进度条）；互动音效 + 粒子反馈。
- 性能：相机视野裁剪（建筑/树/摊位/灯/收集物/NPC/螃蟹/粒子/海鸥/云影）、粒子上限、切后台自动暂停更新并存档。

操作补充：`C` 收藏册 · 长按 `E` 钓鱼抛竿 · 长按 `F` 拍照 · 对话中 `1/2/3` 选选项。

*EN: 2.1 adds a 4-step tutorial, single-source objective navigation, validated v2 saves with corruption recovery, six city-memory cards, a collection album (C), floating contextual prompts with highlight rings, NPC dialog choices, hold-E fishing / hold-F photo, view culling and tab-hidden pause.*

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Yszm043/qingdao-dusk/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Yszm043/qingdao-dusk/reward.svg)
