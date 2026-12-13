# We Media · 宣传片创作提示词库

> 本文件中的 4 组提示词均可直接复制，配合本仓库的 [`BRIEF.md`](./BRIEF.md)、[`ASSETS.md`](./ASSETS.md) 与 [`interactive-demos/`](./interactive-demos/) 使用。

---

## Prompt 1：总导演分镜与脚本文案主提示词（适用于策划 / 大模型生成全套分镜）

```markdown
你是一位擅长 Apple、Linear、Raycast 风格商业产品片的顶级广告导演兼动效指导。请基于以下信息，为全平台内容工作台 **We Media** 创作一套兼具极简克制美学与强传播力的宣传片方案。

## 一、产品核心事实（面向真实创作者与品牌主理人，不编造夸大能力）
- 产品名称：We Media
- 一句话定位：说一句想法，全平台内容安静就位；电脑看全局、手机随手拍板，把创作节奏还给你。
- 四大核心画面锚点：
  1. **深空星环与事项星簇（最震撼主镜头）**：深邃午夜星海 `#050811` 中，内环大号自有品牌与外环 12 大内容平台**内快外慢反向差速公转**；每个标志周围环绕真实的事项微粒——紧急阻塞是红灯心跳闪烁 + 双层雷达波、待审批是醒目常亮大红球、进行中与声量线索是细腻微星；点击红点滑出议案，通过瞬间红点在星环上化为绿色星光（右上角亦可一键切换 Codex 浅白模式）。
  2. **一句话交办，安静成稿**：不再在十几个平台后台与文档之间反复复制粘贴；一句自然想法发出去，选题、图文、短视频与不同平台版本有序汇入右侧待审队列。
  3. **「先读议案，再拍板」双端协同审批**：叠放卡片一次只聚焦一条，先看核心问题、依据与建议再看原稿；桌面端掌控全局，手机端随时随地评分、批注、确认或退回，并能查看多设备在线状态；最终发表始终由人确认。
  4. **极简 Codex 灰视觉秩序 + 全网声量雷达**：几乎零色偏的纸白与浅灰层级（默认 Codex 灰，另有雾蓝灰、亚麻灰、鼠尾草灰三套同风格主题），并能安静发掘 X、YouTube 上的真实用户讨论，逐条核对后再决定是否回应。

## 二、视觉与仓库素材规范
- 官方主色：纯白 `#FFFFFF`、柔雾浅灰 `#F9F9F9`、悬停灰 `#F3F3F3`、选中灰 `#EEEFEF`、标题炭黑 `#202123`、正文深灰 `#4E5052`、极夜黑主按钮 `#191C1D`。
- 节奏与气质：冷静、锋利、留白充足、微音效清脆；禁止赛博霓虹、夸张粒子爆炸、密密麻麻红点弹窗与生硬说明书口吻。
- 可直接调用的仓库素材：
  - 离线交互原型：`interactive-demos/orbital-nebula.html`（深空/浅白双模星环主推，可直接全屏录 60fps）、`interactive-demos/nebula/index.html`、`review-workbench.html`、`dual-device-flow.html`、`color-palettes.html`、`engagement-radar.html`
  - 实机桌面录屏：`assets/ui/recordings/01-brand-nebula-workbench.mp4`、`02-pure-nebula-stage.mp4`、`03-nebula-workbench-loop.mp4`
  - 高清界面实图：`assets/ui/screenshots/11-deep-space-orbital-nebula.png`、`12-deep-space-proposal-drawer.png` 与 `01-ceo-nebula-desktop.png` ~ `10-engagement-mobile.png`
  - 品牌资产：`assets/brand/we-media-badge.svg`、`we-media-mark.svg`、`we-media-colors.css`

## 三、文案与声画纪律
- 面向真实创作者和品牌创始人说话，严禁出现任何工程架构词、接口缩写、测试指标、分辨率标注或内部备注词。
- 禁止复读画面动作的旁白（不要写“现在我们点击这个按钮”“右侧出现了一张卡片”）。
- 45 秒横屏主片中文旁白严格控制在 95–115 字以内，15 秒竖屏版控制在 32–40 字以内，留足鼓点、微音效与静默呼吸空间。

## 四、请按以下结构输出
1. **核心创意概念与 3 句中英文备选 Slogan**
2. **45 秒横屏主宣传片逐镜脚本**（表格列：时间码 | 景别与运镜 | 复用仓库素材 / 需补拍画面 | 屏幕大字卡 4–8 字 | 中文旁白 | 音乐与微音效卡点）
3. **15 秒竖屏快剪版脚本**（前 2 秒必须给“十几个后台切到崩溃 → 一瞬归零为纯净星云”的强视觉反差）
4. **桌面端 + 手机端双屏同框转场与合成建议**
```

---

## Prompt 2：AI 补拍极简美学镜头提示词包（中英双语，适用于 Veo / Kling / Runway / Sora / 即梦）

当片头痛点反差或片尾情绪收束需要电影感实拍空镜时，可直接复用以下 5 组提示词（统一柔和建筑自然光、纯白与浅灰极简工作空间、35mm/50mm 电影浅景深）：

### 镜头 A｜开场痛点反差：繁杂标签页的创作焦虑（3.5 秒）
- **中文**：极简现代工作室桌面，冷白自然侧光，一台铝合金笔记本屏幕前，创作者的手指在触控板和键盘间快速切换窗口，画面微推、轻微手持紧迫感，色调干净偏冷灰，浅景深商业广告摄影，无文字无水印。
- **English**：`Minimalist modern creative studio desk in crisp overcast daylight, close-up of a creator's hands rapidly switching windows on a silver laptop trackpad and keyboard, subtle urgent camera push-in, clean neutral monochrome palette, shallow depth of field commercial cinematography, no text, no watermark.`

### 镜头 B｜一秒归静：纯白桌面的留白呼吸（3 秒）
- **中文**：顶视角垂直俯拍，极简哑光纯白与浅雾灰桌面，一台线条利落的银色笔记本屏幕亮起柔和白光，旁边仅放着一只磨砂黑陶瓷杯，晨光在桌面拉出柔和几何阴影，Apple 发布会级工业美学质感，安静克制，无文字。
- **English**：`Top-down architectural product shot of a sleek silver laptop on a matte pure-white and soft fog-gray desk, subtle geometric morning window shadows, a single matte-black ceramic espresso cup beside it, calm Apple keynote industrial aesthetic, generous negative space, no text.`

### 镜头 C｜移动端无缝衔接：咖啡馆单手轻点拍板（4 秒）
- **中文**：明亮通透的北欧极简咖啡馆窗边，浅灰色石材台面，年轻品牌主理人单手轻松握着一部极简白色无边框手机，拇指自然轻滑并点按屏幕底部区域，窗外柔和自然光勾勒出高级浅灰明暗，50mm 电影浅景深，留出干净屏幕区域便于后期合成，无文字。
- **English**：`Bright Scandinavian minimalist cafe window table in pale limestone gray, a young founder effortlessly holding a sleek bezel-less smartphone in one hand, thumb smoothly tapping the lower area of the screen, soft diffused natural daylight, 50mm cinematic shallow depth of field, clean screen space for UI compositing, no text.`

### 镜头 D｜多设备协同意境：笔记本与手机同框桌面（4 秒）
- **中文**：45 度优雅俯拍极简设计工作室桌面，一台银色笔记本与一部竖放的手机并排静置在 `#F9F9F9` 浅灰质感桌垫上，光线均匀柔和如同画廊展厅，缓慢顺滑的轨道横向滑移运镜，极低饱和度的黑白灰高级秩序感，无文字。
- **English**：`Elegant 45-degree overhead tracking shot of a minimalist studio desk with a silver laptop and an upright smartphone resting side by side on a pale neutral gray mat, gallery-grade soft diffused studio light, silky smooth lateral slider motion, ultra-refined monochrome palette, no text.`

### 镜头 E｜结尾从容收束：合上电脑的轻松一瞬（4 秒）
- **中文**：傍晚柔和微光洒进纯白极简书房，创作者面带从容神情轻轻合上笔记本屏幕，拿起桌边咖啡望向窗外城市天际线，镜头缓缓向后拉远，留出大面积干净亮白构图空间以便淡出至品牌徽标，电影级静谧质感。
- **English**：`Soft late-afternoon daylight in a serene white minimalist studio, a creator calmly closes their silver laptop lid with quiet satisfaction and picks up a coffee cup looking toward the window, slow graceful pull-back revealing generous bright negative space for an end-card logo, refined cinematic mood.`

---

## Prompt 3：Remotion / AE 界面动效与合成提示词（打造 Linear / Apple 级软件展示段落）

```markdown
请读取本仓库的 `assets/brand/we-media-colors.css`、`interactive-demos/nebula/nebula-renderer.js` 以及 `assets/ui/` 下的录屏与截图，为 **We Media** 编写一套 25 秒左右的软件核心演示动效方案（Remotion 或 After Effects 分层运动规范）。

要求：
1. **严格锁死官方色彩与留白**：
   - 背景使用 `#FFFFFF` 与 `#F9F9F9` 的微弱空间景深分层，选区高亮严格使用 `#EEEFEF`，主强调与主按钮锚点使用 `#191C1D`。
   - 严禁彩色霓虹光晕、厚重投影、金属光泽或密集描边；一切层次靠留白、字重和 1–2% 的明度差完成。
   - 缓动曲线严格遵循 `cubic-bezier(0.22, 1, 0.36, 1)`，收尾轻柔有阻尼。
2. **四段必做标志性 UI 运镜**：
   - **Lens 1（纯白星云绽放）**：复用 `02-pure-nebula-stage.mp4` 全屏淡入，画面微微前推（1.00 → 1.06），随后优雅缩入桌面窗口平滑衔接到 `01-brand-nebula-workbench.mp4` 的完整双栏工作台。
   - **Lens 2（聚焦输入框与快捷任务）**：特写放大 `02-nebula-quick-draft.png` 下半部，星云自然淡退、5 枚品牌快捷胶囊横向浮现，一句话流畅打字落入输入框。
   - **Lens 3（议案卡片抬升 + 四色板快切）**：从右侧叠放卡片平滑展开 `04-desktop-proposal-review.png`，在“核心问题 / 管家建议 / 4 分 / 通过审核”处做 3 拍节奏高亮，并用 `05-palette-switcher-preview.png` 做 1.2 秒的四组色板丝滑扫光切替。
   - **Lens 4（桌面转手机双端同框）**：屏幕向右轻退，右侧滑入手机框架展示 `06-mobile-review-queue.png` → `07-mobile-proposal-detail.png` → `08-mobile-device-menu.png`，最后连同 `09-engagement-desktop.png` 一起收敛回纯白画布中央的 `we-media-badge.svg`。
```

---

## Prompt 4：旁白润色与配音节奏核对提示词

```markdown
请帮我润色下面这段 **We Media** 宣传片中文旁白初稿：

【粘贴初稿】

润色要求：
1. **口吻**：像 Apple 发布会旁白或一位审美品位极高的产品创始人娓娓道来——克制、笃定、短句有力、留白高级；不要推销叫卖腔，不要空泛大词（如“颠覆”“赋能”“全链路生态”），不要功能说明书口吻。
2. **字数死线**：
   - 45 秒主片总字数（含自然停顿）严格控制在 **95–115 个汉字**，留足纯音乐与清脆界面微音效的空间；
   - 15 秒竖屏快剪版严格控制在 **32–40 个汉字**。
3. **绝对禁用**：一切工程架构、底层协议、接口术语、测试数字或内部备注表达。
4. **交付格式**：输出最终口播稿 + 按时间码切分的停顿标注（明确标出至少 2 处 1.5 秒以上的纯音乐/纯画面留白点）。
```
