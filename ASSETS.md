# We Media · 宣传片素材清单（实测规格）

> 本仓库全部素材均已脱敏校验、单文件均小于 2 MB，可直接克隆或下载用于剪辑、后期合成与交互录屏。

---

## 一、免登录离线交互原型（`interactive-demos/`）

> **使用方式**：直接双击对应 `.html` 文件在 Chrome / Safari / Arc 浏览器打开即可交互操作；如需 60fps 超清无损素材，可直接用系统录屏或 Screen Studio 全屏录制。

| 路径 | 大小 | 核心体验与录屏建议 |
| --- | ---: | --- |
| [`interactive-demos/orbital-nebula.html`](./interactive-demos/orbital-nebula.html) | 114 KB（复用 `./nebula/marks/`） | **深空宇宙星环总控台（主推 Hero 镜头）**：默认深空星海并支持右上角一键切「浅白」；内环品牌与外环平台反向差速公转 + 流光星轨，周围星簇微粒以大小与颜色区分事项（紧急处理红灯闪烁脉冲、待我审批常亮大红球、进行中与声量微粒），点红点直接滑出议案抽屉、通过后实时变绿 |
| [`interactive-demos/nebula/index.html`](./interactive-demos/nebula/index.html) | 291.2 KB（含图标包共 33 文件） | **纯白立体星云独立舞台**：纯白背景无侧栏，可演示星云旋转、弧形光束点亮品牌与平台图标、下方快捷任务联动、点击写入草稿（支持重新播放与切换减少动效） |
| [`interactive-demos/review-workbench.html`](./interactive-demos/review-workbench.html) | 87.6 KB | **「先读议案再拍板」双端审批**：内置 4 份脱敏样稿，可演示展开依据、1–5 分评分、填写意见、通过审核后丝滑切下一条；缩窄窗口自动切换手机布局 |
| [`interactive-demos/dual-device-flow.html`](./interactive-demos/dual-device-flow.html) | 66.8 KB | **电脑 + 手机协同发布流**：演示在手机端切换 Mac Studio / 手机路径、查看状态以及保留本人最终扫码确认的安全边界 |
| [`interactive-demos/color-palettes.html`](./interactive-demos/color-palettes.html) | 98.6 KB | **四套极简配色实时切换**：在同一份议案里一键切换 Codex 灰 / 雾蓝灰 / 亚麻灰 / 鼠尾草灰，并保留已选评分与意见，适合录 1–2 秒极简配色炫技镜头 |
| [`interactive-demos/engagement-radar.html`](./interactive-demos/engagement-radar.html) | 81.7 KB | **全网声量雷达离线演练**：以虚构读书笔记讨论为例，演示发现 X / YouTube 真实求助、逐条核对原文、选择配图与拟定回复 |

---

## 二、品牌标识与官方色板（`assets/brand/`）

| 文件 | 格式 / 大小 | 用途建议 |
| --- | --- | --- |
| [`assets/brand/we-media-badge.svg`](./assets/brand/we-media-badge.svg) | SVG · 311 B | 极简浅灰底炭黑 `W` 徽标（与 Codex 灰审批界面一致），推荐用于片尾纯白定格与字卡角标 |
| [`assets/brand/we-media-mark.svg`](./assets/brand/we-media-mark.svg) | SVG · 576 B | 深墨绿极简看板矢量图标，适合深色背景、应用图标展示与转场图形 |
| [`assets/brand/we-media-colors.css`](./assets/brand/we-media-colors.css) | CSS · 2.8 KB | 4 套配色共 92 个 `--wm-*` 作用域颜色变量，Remotion / 网页动效可直接引入 |
| [`assets/brand/we-media-colors.json`](./assets/brand/we-media-colors.json) | JSON · 2.8 KB | 结构化 sRGB 配色 Token 表，方便 AE / Figma / 剪辑包装精准吸色 |

---

## 三、真实界面交互录屏（`assets/ui/recordings/`）

| 文件 | 分辨率 | 时长 | 帧率 | 大小 | 画面内容与推荐分镜位 |
| --- | --- | ---: | ---: | ---: | --- |
| [`01-brand-nebula-workbench.mp4`](./assets/ui/recordings/01-brand-nebula-workbench.mp4) | `1440×900` | `20.0s` | `16 fps` | `1.06 MB` | **核心主录屏**：完整桌面首页，品牌星云依次原色点亮（BotStudio → WatchPaw → EdgeDeck → ContextStudio）、底部推荐胶囊同步切换，随后聚焦输入框浮现快捷任务并预填草稿，右侧叠放「优先处理 + 待我审批」卡片。适合 `05–15s` 主段落 |
| [`02-pure-nebula-stage.mp4`](./assets/ui/recordings/02-pure-nebula-stage.mp4) | `1360×900` | `9.0s` | `16 fps` | `551.8 KB` | **纯白无侧栏星云舞台**：极度干净的留白构图，仅保留星云与底部极简输入框，最适合作为 `05–08s` 破局登场镜头或放进 3D 屏幕样机里二次运镜 |
| [`03-nebula-workbench-loop.mp4`](./assets/ui/recordings/03-nebula-workbench-loop.mp4) | `1440×900` | `9.0s` | `16 fps` | `487.8 KB` | **全平台星云总览循环**：平台图标均匀环绕点亮，适合做快切补位或背景叠化镜头 |

> **高帧率提示**：上述 3 条 `.mp4` 为 16fps 轻量参考录屏（方便快速剪辑试拼）；如需 60fps 4K 终版画面，直接打开 [`interactive-demos/nebula/index.html`](./interactive-demos/nebula/index.html) 全屏录制即可获得丝滑原生帧率。

---

## 四、脱敏高清界面截图（`assets/ui/screenshots/`）

| 文件 | 分辨率 | 大小 | 画面内容与使用建议 |
| --- | --- | ---: | --- |
| [`11-deep-space-orbital-nebula.png`](./assets/ui/screenshots/11-deep-space-orbital-nebula.png) | `1440×900` | `684 KB` | **主推视觉**：深空宇宙星环总控台全景（210 颗繁星、差速双环、大号发光品牌标、闪烁红灯紧急事项与悬浮议案卡片） |
| [`12-deep-space-proposal-drawer.png`](./assets/ui/screenshots/12-deep-space-proposal-drawer.png) | `1440×900` | `465 KB` | 深空模式点红点滑出「先读议案再拍板」暗色磨砂玻璃审批抽屉 |
| [`01-ceo-nebula-desktop.png`](./assets/ui/screenshots/01-ceo-nebula-desktop.png) | `1440×900` | `228.5 KB` | 桌面端浅白首页全景：品牌优先点亮星云 + 右侧叠放待审卡片，适合浅色视觉展示与定帧 |
| [`02-nebula-quick-draft.png`](./assets/ui/screenshots/02-nebula-quick-draft.png) | `1440×900` | `196.1 KB` | 输入框聚焦态：星云退隐、5 枚品牌快捷任务栏浮现、草稿已自动填入 |
| [`03-pure-nebula-stage.png`](./assets/ui/screenshots/03-pure-nebula-stage.png) | `1360×900` | `148.9 KB` | 纯净纯白画布星云特写，适合做平面海报或片头转场定格 |
| [`04-desktop-proposal-review.png`](./assets/ui/screenshots/04-desktop-proposal-review.png) | `996×822` | `102.1 KB` | 桌面端「先读议案再拍板」视图（Codex 灰）：清晰呈现问题、依据、建议、原稿与评分操作 |
| [`05-palette-switcher-preview.png`](./assets/ui/screenshots/05-palette-switcher-preview.png) | `996×825` | `108.4 KB` | 顶部带四组配色切换栏的同稿对比视图，展示极简克制美学 |
| [`06-mobile-review-queue.png`](./assets/ui/screenshots/06-mobile-review-queue.png) | `1080×2400` | `175.8 KB` | 手机端「待我审批」叠放卡片首页，适合放进手机样机做单手操作镜头 |
| [`07-mobile-proposal-detail.png`](./assets/ui/screenshots/07-mobile-proposal-detail.png) | `390×844` | `93.8 KB` | 手机端议案详情页与 1–5 评分条，紧凑清晰、主操作位于首屏 |
| [`08-mobile-device-menu.png`](./assets/ui/screenshots/08-mobile-device-menu.png) | `1080×2400` | `168.5 KB` | 手机端左上角「选择工作设备」菜单，直观体现多设备协同状态 |
| [`09-engagement-desktop.png`](./assets/ui/screenshots/09-engagement-desktop.png) | `1440×1129` | `158.5 KB` | 桌面端全网声量发现视图：按真实求助优先级逐条审阅原文与拟回复 |
| [`10-engagement-mobile.png`](./assets/ui/screenshots/10-engagement-mobile.png) | `390×1639` | `158.8 KB` | 手机端 X 讨论回复审阅与配图预选视图，展示窄屏同样清晰有序 |
