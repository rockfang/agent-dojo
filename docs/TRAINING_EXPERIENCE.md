
# TRAINING_EXPERIENCE.md

# Agent Dojo — Training Experience Design

## 1. 产品定位

Agent Dojo 不是：

- 在线 IDE
- AI 编程平台
- 快捷键文档
- Dashboard 工具

而是：

AI CLI Keyboard Flow Trainer

目标：
让用户在 AI CLI（Codex CLI、Claude Code 等）中形成：

- keyboard flow
- prompt editing rhythm
- command line muscle memory
- AI CLI 操作节奏

产品核心：

Flow > Learning

用户不应该感觉：
“我在学习快捷键”

而应该感觉：
“我正在像高手一样流畅操作”

---

## 2. 当前阶段边界（V1）

当前阶段 ONLY 聚焦：

Prompt Composer Editing

包括：

- 光标移动
- 删除
- prompt editing
- prompt history
- keyboard workflow
- command line editing

当前不做：

- workflow simulator
- AI orchestration
- real filesystem
- real terminal
- sandbox runtime
- WebContainer
- xterm.js
- Monaco
- complex architecture

目标：
先建立真正的“训练感”。

---

## 3. 产品核心体验

产品体验关键词：

- Calm
- Focused
- Minimal
- Rhythmic
- Flow
- Quiet
- Terminal-like
- Keyboard-first

整体感受：

像：
- terminal
- keyboard dojo
- CLI rhythm trainer

而不是：
- IDE
- dashboard
- 学习平台

---

## 4. 训练体验哲学

### 核心目标

不要让用户：

“学习快捷键”

而要让用户：

“进入 keyboard flow”

---

### Flow State

理想状态：

用户开始：

Ctrl+W
Ctrl+A
Ctrl+K
Ctrl+R

连续无思考输入。

用户产生感觉：

“我开始真的像 Codex CLI 老手了”

---

## 5. Lesson Philosophy

Lesson 的本质：

Drill（动作训练）

类似：

- 钢琴音阶
- FPS 压枪
- Vim Tutor

---

### Lesson 特点

Lesson 必须：

- 极短
- 高频
- 单目标
- 自动下一关
- 不打断 flow

每个 Lesson：

只训练一个动作。

例如：

Lesson 01
Move to line start

输入：
debug auth middleware timeout

用户：
Ctrl+A

立刻 PASS。

---

### Lesson 节奏

目标节奏：

3~8 秒一关

不是长阅读。
不是复杂教程。

而是：

高频 keyboard rhythm。

---

## 6. Combo Philosophy

Combo 的目标不是：

游戏化炫技。

而是：

强化 keyboard rhythm。

---

### Combo Feeling

Combo 应该：

轻
克制
terminal-like

例如：

✓ CLEAN
✓ PERFECT
FLOW x4

避免：

- 巨大动画
- 花哨特效
- 强打断反馈

---

## 7. Challenge Philosophy

Challenge 才是未来真正的“高手模式”。

Challenge：

训练 keyboard routing。

用户开始思考：

“最快键盘路径是什么？”

---

### Challenge 示例

目标：

把：

please help me debug auth middleware timeout issue

改成：

debug auth timeout

限制：

- keyboard only
- 最少按键
- 最短时间

---

### Challenge Feeling

Challenge 应该像：

- speedrun
- 音游
- 格斗连招
- terminal mastery

用户感受：

“我在秀操作”

而不是：

“我在考试”

---

## 8. Feedback Design

反馈必须：

- 快
- 轻
- 高频
- 不打断输入

---

### 弱反馈

例如：

- caret glow
- subtle flash
- tiny pulse
- smooth transition

---

### 中反馈

例如：

✓ CLEAN
✓ PERFECT

---

### 强反馈（仅 challenge）

例如：

FLOW STATE
COMBO x12

---

## 9. UI Emotion

UI 应该：

- calm
- dark
- breathing
- focused
- terminal-like

避免：

- dashboard feeling
- noisy animations
- heavy IDE feeling
- clutter

---

### 呼吸感

Terminal 类产品：

不是静态的。

需要：

- subtle motion
- breathing feeling
- smooth transitions

但必须：

极克制。

---

## 10. Growth System

成长系统：

弱存在。

不要：

- KPI dashboard
- 巨大排行榜
- 大量统计图

只需要：

New Personal Best
Top 18%

这种轻反馈。

---

## 11. Free Flow Mode

Free Mode：

不是：
“无规则模式”

而是：

Zen Terminal

类似：

Monkeytype Zen Mode

特点：

- 安静
- 无压力
- 无评分
- keyboard-only
- focus

---

## 12. 最重要原则

如果一个功能会破坏：

- flow
- calm
- focus
- keyboard rhythm

则不要实现。

---

## 13. 当前阶段重点

当前阶段：

不要新增复杂功能。

重点优化：

- lesson rhythm
- combo feeling
- feedback timing
- flow state
- keyboard immersion
- terminal breathing feeling

目标：

让用户：

“想继续练”
