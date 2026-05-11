# Agent Dojo — UI / Training Experience Polish (V1)

当前版本已经具备基础训练功能：

- lesson
- composer
- keymap
- combo
- feedback

但目前整体仍然偏“功能页面”。

下一阶段目标：

不要新增复杂功能。
重点是：

# 打磨训练体验（Training Experience）

目标参考：

- Monkeytype 的输入节奏感
- terminal 的专注感
- keyboard dojo 的修行感

避免：

- dashboard feeling
- IDE feeling
- 信息过载
- 持续占据注意力的 UI

---

# 一、当前核心问题

当前右侧 Keymap 面板信息量过大。

问题：

- 用户一直在“阅读”
- 而不是进入 keyboard flow
- 页面像功能文档
- 而不是训练场

当前 UI 缺少：

- 专注感
- 节奏感
- Flow State

---

# 二、核心设计原则

UI 必须服务于：

- flow
- calm
- focus
- keyboard rhythm

而不是：

- 信息完整
- 功能堆叠

---

# 三、Keymap 区域改造（重点）

## 当前问题

右侧完整快捷键列表长期显示。

会持续干扰：

- lesson focus
- keyboard immersion

---

## 改造目标

Lessons 模式：

只展示：

# 当前 Lesson 相关提示

例如：

```txt
目标：
Move to line start

Hint:
Ctrl + A
```

或者：

```txt
💡 Hint Available
```

用户点击后：

再展开提示。

当前 V1 采用：

- 右侧只常驻当前关卡 Hint
- 不常驻完整 Keymap 列表
- 完整快捷键通过顶部 Cheatsheet 打开

---

# 四、增加全局 Cheatsheet（重点）

新增：

# “查看全部快捷键”

入口。

位置建议：

顶部导航：

```txt
[ Cheatsheet ]
```

或者：

```txt
⌘ Keymap
```

---

# 五、Cheatsheet 设计

不要：

- dashboard table
- 后台风格

而应该：

# terminal-style overlay

例如：

```txt
MOVEMENT
Ctrl+A    line start
Ctrl+E    line end

EDITING
Ctrl+W    delete word
Ctrl+K    delete to end
```

特点：

- dark
- minimal
- monospace
- semi-transparent overlay
- terminal feeling

打开方式：

- 点击按钮
- 或快捷键

关闭方式：

- ESC
- 点击空白

当前 V1 先支持：

- 顶部「快捷键 / Keymap」按钮
- ESC 关闭
- 点击空白关闭

---

# 六、Lesson 体验优化

Lesson：

本质是：

# Drill（动作训练）

必须：

- 极短
- 高频
- 自动下一关
- 不打断节奏

---

## 当前建议

完成后：

自动进入下一关。

当前 V1 的实际策略：

- 完成后保留当前输入框状态 2 秒
- 让用户看清本次操作效果，例如光标跳转或文本删除结果
- 按钮显示「下一关（2秒）」/ `Next (2s)`
- 用户可点击按钮立即进入下一关
- 倒计时结束自动进入下一关

原则：

- 按钮必须轻量
- 不做重结算
- 不打断 keyboard flow

---

# 七、Combo / Feedback 打磨

Combo：

目标不是游戏化。

目标是：

# 强化 keyboard rhythm

反馈必须：

- 轻
- 快
- terminal-like

例如：

```txt
✓ CLEAN
✓ PERFECT
FLOW x4
```

避免：

- 巨大动画
- noisy effect
- heavy motion

---

# 八、Flow State（重要）

随着 combo 增加：

UI 可以：

- 更安静
- 更聚焦
- 减少辅助提示

目标：

让用户逐渐进入：

# keyboard flow

---

# 九、Free Mode 调整

Free Mode：

不是：

“无规则模式”

而是：

# Zen Terminal

特点：

- 安静
- 无压力
- keyboard-only
- focus

类似：

Monkeytype Zen Mode

---

# 十、整体气质

产品整体应该像：

- keyboard dojo
- CLI rhythm trainer
- terminal zen space

关键词：

- Calm
- Focused
- Minimal
- Rhythmic
- Quiet
- Keyboard-first
- Terminal-like

---

# 十一、重要原则

如果一个 UI 元素会破坏：

- flow
- calm
- focus
- keyboard rhythm

则：

不要实现。
