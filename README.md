<div align="center">
  <img src="./assets/brand/we-media-badge.svg" width="72" alt="We Media Logo" />
  <h1>We Media · 宣传片创意与素材包</h1>
  <p><strong>全平台内容总控台——说一句想法，它安静备好全套稿件；电脑看全局、手机随手拍板。</strong></p>
  <p>
    <a href="./BRIEF.md">创意 Brief</a> ·
    <a href="./PROMPTS.md">导演与补拍提示词</a> ·
    <a href="./ASSETS.md">素材清单</a> ·
    <a href="./interactive-demos/orbital-nebula.html">深空星环总控台（主推）</a> ·
    <a href="./interactive-demos/review-workbench.html">离线审批体验</a>
  </p>
</div>

---

## 30 秒快速上手

1. **先看 [BRIEF.md](./BRIEF.md)**（3 分钟读懂 We Media 的产品灵魂、四大视觉锚点、极简「Codex 灰」官方色板与 45 秒情绪曲线）。
2. **直接双击浏览器体验 6 个零后端离线原型**（位于 [interactive-demos/](./interactive-demos/)，**无需登录、无需搭环境**，可直接交互体验或全屏录制 60fps 干净画面）：
   - **[interactive-demos/orbital-nebula.html](./interactive-demos/orbital-nebula.html)（主推宣传片 Hero 镜头）**：**深空宇宙星环总控台**（右上角支持一键切换「深空 / 浅白」）——内环大号品牌标与外环平台标反向差速公转，周围星簇微粒以大小与颜色区分全部事项（紧急处理红灯闪烁脉冲、待我审批常亮大红点、进行中与声量微粒），点红点直接滑出议案审批、通过后实时变绿。
   - [interactive-demos/nebula/index.html](./interactive-demos/nebula/index.html)：纯白极简立体星云舞台（自动点亮、点击预填）。
   - [interactive-demos/review-workbench.html](./interactive-demos/review-workbench.html)：「先读议案，再拍板」桌面与手机双端审批工作台。
   - [interactive-demos/dual-device-flow.html](./interactive-demos/dual-device-flow.html)：电脑端排版与手机端随手审批的多设备协同路径。
   - [interactive-demos/color-palettes.html](./interactive-demos/color-palettes.html)：一键切换 4 套极简低对比配色（Codex 灰 / 雾蓝灰 / 亚麻灰 / 鼠尾草灰）。
   - [interactive-demos/engagement-radar.html](./interactive-demos/engagement-radar.html)：全网声量雷达（发现真实用户讨论、逐条审阅与配图预演）。
3. **浏览现成录屏与高清界面截图**：
   - [assets/ui/recordings/](./assets/ui/recordings/)：3 段真实桌面交互录屏（品牌星云 + 审批卡片、纯净留白星云画布、全平台循环）。
   - [assets/ui/screenshots/](./assets/ui/screenshots/)：12 张覆盖深空星环总控台、深空议案抽屉、纯白星云首页、四色板对比、手机叠放卡片与声量雷达的脱敏界面实图。
   - 完整分辨率、时长、体积与分镜建议见 [ASSETS.md](./ASSETS.md)。
4. **直接取用 [PROMPTS.md](./PROMPTS.md)**：内置 4 组即拿即用的提示词（总导演 45s/15s 分镜脚本、中英双语极简办公空镜提示词、Remotion / AE 界面运镜脚本、旁白字数打磨）。

---

## 仓库目录结构

| 路径 | 用途 |
| --- | --- |
| [`BRIEF.md`](./BRIEF.md) | 产品定位、四大核心画面锚点、Codex 灰四套配色规范、45 秒节奏曲线与文案红线 |
| [`PROMPTS.md`](./PROMPTS.md) | 4 组可直接复制的提示词（总导演分镜、AI 补拍空镜、界面动效合成、旁白润色） |
| [`ASSETS.md`](./ASSETS.md) | 全仓录屏、截图、品牌标识与离线原型的实测规格及分镜使用建议 |
| [`interactive-demos/`](./interactive-demos/) | 6 套免登录离线交互原型（深空星环总控台、纯白立体星云、议案审批、双端协同、四套配色切换、声量雷达）及完整开源许可 |
| [`assets/brand/`](./assets/brand/) | 官方矢量标识（深墨看板标 + 极简白底 `W` 徽标）、`we-media-colors.css` 与 `we-media-colors.json` 官方色板 |
| [`assets/ui/recordings/`](./assets/ui/recordings/) | 3 段桌面端真实交互录屏（`.mp4`），含无侧栏纯白星云便于后期自由合成 |
| [`assets/ui/screenshots/`](./assets/ui/screenshots/) | 12 张桌面端与移动端核心界面实图（`.png`），含深空宇宙星环与 Codex 灰双视觉 |

---

## 核心界面一览

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/ui/screenshots/11-deep-space-orbital-nebula.png" width="420" alt="深空星环总控台" /><br />
      <sub><b>深空星环总控台 · 差速公转与红点警示星簇（主推）</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="./assets/ui/screenshots/12-deep-space-proposal-drawer.png" width="420" alt="深空议案审批抽屉" /><br />
      <sub><b>点红点直开议案 · 通过后星环实时转绿</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./assets/ui/screenshots/04-desktop-proposal-review.png" width="420" alt="先读议案再拍板" /><br />
      <sub><b>浅白 Codex 灰 · 先读议案再拍板</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="./assets/ui/screenshots/06-mobile-review-queue.png" width="210" alt="手机端待我审批" />
      <img src="./assets/ui/screenshots/08-mobile-device-menu.png" width="210" alt="多设备协同菜单" /><br />
      <sub><b>手机端随手审批 · 多设备实时状态</b></sub>
    </td>
  </tr>
</table>

---

> **开源与版权说明**：`interactive-demos/nebula/` 的立体星云渲染与动效遵循 Apache-2.0 许可（详见目录内 [`LICENSE`](./interactive-demos/nebula/LICENSE) 与 [`NOTICE`](./interactive-demos/nebula/NOTICE)）；各内容平台标识版权归原平台所有，详见 [`SOURCES.md`](./interactive-demos/nebula/marks/SOURCES.md)。
