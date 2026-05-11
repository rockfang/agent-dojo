# Agent Dojo

AI CLI / TUI 操作训练场。

---

# 1. 项目背景

AI Coding 正在从：

- Chat
- IDE Copilot

演变为：

- AI CLI
- Agent Runtime
- Context Orchestration

现代 AI CLI（Codex CLI、Claude Code 等）已经不仅是聊天框。

它们正在演变成：

- AI Native IDE
- Agent 控制台
- Workflow Runtime
- Context Orchestration Interface

用户不仅需要学习：

- prompt
- AI 对话

更需要学习：

- keyboard workflow
- context injection
- agent orchestration
- prompt editing
- diff review
- AI workflow rhythm

---

# 2. 项目目标

Agent Dojo 希望构建一个：

AI CLI Workflow Training Playground

帮助用户训练：

- AI CLI 快捷键肌肉记忆
- Prompt Editing
- Context Injection
- Slash Commands
- Workflow Rhythm
- Agent Recovery
- Diff Review
- AI Native 工作流能力

---

# 3. 核心理念

本项目不尝试替代真实开发。

它不是：

- 在线 IDE
- AI 编程平台
- GitHub 替代品

而是：

AI Coding 基础操作训练场。

类似：

- Vim Tutor
- Aim Trainer
- Flight Simulator
- 钢琴音阶练习

目标：

帮助用户形成：

- AI 工作流肌肉记忆
- Keyboard-first 操作习惯
- Context intuition
- Prompt rhythm

---

# 4. 产品边界

## 适合训练场的能力

### 输入操作

- 快捷键
- prompt editing
- 光标移动
- 删除操作
- prompt history

### AI CLI 操作

- slash command
- @file
- context injection
- prompt compression

### Workflow

- diff review
- log analysis
- agent repair
- task decomposition

---

## 不适合训练场的能力

### 长周期工程能力

例如：

- 架构设计
- 团队协作
- 技术债治理
- release 风险

这些仍然依赖真实项目。

---

# 5. 产品阶段规划

## V1 — Codex CLI Keymap Trainer

目标：

训练 Codex CLI 输入框快捷键和 prompt 操作。

重点：

- keyboard workflow
- prompt editing
- command line muscle memory

不实现：

- 真实 AI
- 真实 terminal
- 真实 filesystem
- git
- sandbox runtime

---

## V2 — Context Injection Trainer

训练：

- @file
- slash command
- context selection
- prompt compression

---

## V3 — Workflow Simulator

训练：

- log analysis
- diff review
- bug fixing
- agent recovery

引入：

- fake repo
- fake logs
- fake diff

---

## V4 — Real Project Companion

未来可能：

- Electron
- WebContainer
- Real filesystem
- Real Codex CLI integration

---

# 6. CLI Profile 系统

长期支持多种 CLI Profile：

- Codex CLI
- Claude Code
- Gemini CLI
- Aider
- OpenClaw
- Custom CLI

抽象：

```ts
type CliProfile = {
  id: string
  name: string
  keymaps: KeymapRule[]
  commands: SlashCommand[]
  lessons: Lesson[]
}
```

当前 V1：

仅实现：

```txt
profiles/codex
```

---

# 7. 技术路线

## 当前阶段

Browser-only Web App

技术栈：

- Vue 3
- TypeScript
- Vite
- VoidZero / void0 ecosystem
- Pinia

---

## 当前明确不做

禁止：

- xterm.js
- Monaco
- Plugin System
- Complex Event Bus
- Over-engineering
- Real AI Integration
- Real Filesystem

---

# 8. UI / UX 风格

整体风格：

- dark
- calm
- terminal-like
- keyboard-first
- focused
- minimal

参考：

- Codex CLI
- Claude Code
- modern terminal UI

避免：

- 花哨动画
- 重型 IDE 感
- 复杂布局

---

# 9. 工程原则

## Keep MVP Small

优先：

- 训练感
- 操作反馈
- keyboard rhythm

而不是：

- 大而全
- 复杂架构
- 插件化

---

## Focus on Training Feeling

目标不是：

“复刻真实 Codex CLI”

目标是：

“训练真实 Codex CLI 的操作节奏与肌肉记忆”

---

# 10. 当前阶段目标

当前 Sprint：

仅实现：

Codex CLI Keymap Trainer

不要提前实现：

- Workflow
- AI orchestration
- Real terminal
- Complex abstractions

后续按阶段演进。
