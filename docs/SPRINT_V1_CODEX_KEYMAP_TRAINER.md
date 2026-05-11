# Sprint V1 — Codex CLI Keymap Trainer

---

# 1. 当前目标

实现一个：

Codex CLI 输入框快捷键训练器。

目标：

帮助用户训练：

- keyboard muscle memory
- prompt editing
- command line workflow

重点：

让用户感觉：

“真的在练 Codex CLI”

---

# 2. 当前阶段边界

当前阶段：

只训练：

- 输入框快捷键
- prompt editing
- prompt history

---

# 当前明确不做

禁止：

- workflow simulator
- AI orchestration
- real filesystem
- git
- sandbox runtime
- xterm.js
- Monaco
- plugin system

---

# 3. MVP 页面结构

```txt
┌──────────────────────────────┐
│ Header                       │
├──────────────┬───────────────┤
│ Keymap List  │ Training Area │
│              │               │
│              │ Composer      │
│              │               │
├──────────────┴───────────────┤
│ Action Log / Feedback        │
└──────────────────────────────┘
```

---

# 4. MVP 功能

## Composer Input

支持：

| 功能 | 快捷键 |
|---|---|
| 行首 | Ctrl + A |
| 行尾 | Ctrl + E |
| 删除整行 | Ctrl + U |
| 删除到行尾 | Ctrl + K |
| 删除前一个单词 | Ctrl + W |
| 多行输入 | Shift + Enter |
| prompt history | ↑ / ↓ |
| 搜索历史 | Ctrl + R |
| 清屏 | Ctrl + L |
| 中断 | Ctrl + C |
| 退出提示 | Ctrl + D |

---

# 5. 训练模式

## 5.1 自由练习

用户自由输入。

用于：

- 熟悉快捷键
- 肌肉记忆训练

---

## 5.2 关卡练习

系统给出目标。

例如：

```txt
任务：
删除 “auth middleware” 单词
```

用户必须：

使用正确快捷键完成。

---

# 6. 评分机制

评分维度：

| 指标 | 含义 |
|---|---|
| Accuracy | 是否正确完成 |
| Speed | 操作耗时 |
| Key Usage | 是否使用目标快捷键 |
| Actions Count | 操作次数 |

---

# 7. UI 风格

参考：

- Codex CLI
- Claude Code

特点：

- dark mode
- monospace
- minimal
- terminal-like
- keyboard-first

---

# 8. 技术栈

- Vue 3
- TypeScript
- Vite
- Pinia

---

# 9. 推荐目录结构

```txt
agent-dojo/
├─ src/
│  ├─ pages/
│  │  ├─ HomePage.vue
│  │  └─ TrainerPage.vue
│  │
│  ├─ components/
│  │  ├─ ComposerInput.vue
│  │  ├─ KeymapPanel.vue
│  │  ├─ TrainingPanel.vue
│  │  ├─ FeedbackPanel.vue
│  │  └─ ActionLog.vue
│  │
│  ├─ profiles/
│  │  └─ codex/
│  │      ├─ keymaps.ts
│  │      ├─ lessons.ts
│  │      └─ shortcuts.ts
│  │
│  ├─ stores/
│  │  └─ trainer.ts
│  │
│  ├─ utils/
│  │  ├─ keymapEngine.ts
│  │  ├─ scoring.ts
│  │  └─ history.ts
│  │
│  └─ styles/
│
├─ public/
├─ package.json
└─ vite.config.ts
```

---

# 10. 工程原则

## 不要过度设计

避免：

- 提前插件化
- Event Bus
- Command System
- Terminal Engine
- 大量抽象层

---

## 当前重点

优先：

- 输入体验
- keyboard interaction
- 训练反馈
- 操作节奏

而不是：

- 功能复杂度

---

# 11. 当前最重要目标

第一版成功标准：

用户实际练习后：

进入真实 Codex CLI 时：

- 更熟练
- 更顺手
- 更少卡顿
- 更有 keyboard workflow 感

即可。
