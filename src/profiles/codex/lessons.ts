import type { LocalizedText } from '../../i18n/messages'

export type LessonCheck =
  | { type: 'value-equals'; value: string | LocalizedText }
  | { type: 'cursor-at'; position: 'start' | 'end' }
  | { type: 'contains-newline' }
  | { type: 'history-search-open' }

export type LessonVariant = {
  initialValue: string | LocalizedText
  initialCursor?: number | Partial<Record<keyof LocalizedText, number>>
  prompt?: LocalizedText
  check: LessonCheck
}

export type Lesson = {
  id: string
  title: LocalizedText
  prompt: LocalizedText
  initialValue: string
  initialCursor?: number
  targetKeymapId: string
  expectedActions: string[]
  check: LessonCheck
  variants?: LessonVariant[]
}

export const codexLessons: Lesson[] = [
  {
    id: 'move-line-start',
    title: { en: 'Jump to the front', zh: '跳到开头' },
    prompt: { en: 'Move the cursor to the beginning of this prompt.', zh: '把光标移动到当前 prompt 的开头。' },
    initialValue: 'implement login validation',
    initialCursor: 'implement login validation'.length,
    targetKeymapId: 'line-start',
    expectedActions: ['line-start'],
    check: { type: 'cursor-at', position: 'start' },
    variants: [
      {
        initialValue: {
          en: 'review the login form and find the mobile overflow bug',
          zh: '帮我检查登录表单，找出移动端按钮溢出的问题',
        },
        check: { type: 'cursor-at', position: 'start' },
      },
      {
        initialValue: {
          en: 'draft a safer rollout plan for the billing retry worker',
          zh: '帮我给 billing retry worker 写一个更安全的发布计划',
        },
        check: { type: 'cursor-at', position: 'start' },
      },
      {
        initialValue: {
          en: 'explain why this database migration fails in staging',
          zh: '解释一下这个数据库迁移为什么会在 staging 失败',
        },
        check: { type: 'cursor-at', position: 'start' },
      },
      {
        initialValue: {
          en: 'review this diff and focus on user visible regressions',
          zh: 'review 这次 diff，优先找用户可见的回归',
        },
        check: { type: 'cursor-at', position: 'start' },
      },
    ],
  },
  {
    id: 'move-line-end',
    title: { en: 'Return to the end', zh: '回到末尾' },
    prompt: { en: 'Move the cursor to the end of this prompt.', zh: '把光标移动到当前 prompt 的末尾。' },
    initialValue: 'summarize failing tests',
    initialCursor: 0,
    targetKeymapId: 'line-end',
    expectedActions: ['line-end'],
    check: { type: 'cursor-at', position: 'end' },
    variants: [
      {
        initialValue: {
          en: 'summarize the failing Playwright tests before changing code',
          zh: '先总结这些失败的 Playwright 测试，再决定怎么改代码',
        },
        initialCursor: 0,
        check: { type: 'cursor-at', position: 'end' },
      },
      {
        initialValue: {
          en: 'turn this product note into developer facing docs',
          zh: '把这段产品说明改成面向开发者的文档',
        },
        initialCursor: 0,
        check: { type: 'cursor-at', position: 'end' },
      },
      {
        initialValue: {
          en: 'compare both component APIs and recommend the simpler one',
          zh: '比较这两个组件 API，然后推荐更简单的方案',
        },
        initialCursor: 0,
        check: { type: 'cursor-at', position: 'end' },
      },
      {
        initialValue: {
          en: 'inspect the error log and list the most likely root causes',
          zh: '分析这段错误日志，列出最可能的根因',
        },
        initialCursor: 0,
        check: { type: 'cursor-at', position: 'end' },
      },
    ],
  },
  {
    id: 'delete-previous-word',
    title: { en: 'Remove the last word', zh: '删除最后一个词' },
    prompt: { en: 'Delete only the word "middleware" using the target shortcut.', zh: '用目标快捷键只删除 “middleware” 这个词。' },
    initialValue: 'fix auth middleware',
    initialCursor: 'fix auth middleware'.length,
    targetKeymapId: 'delete-word-back',
    expectedActions: ['delete-word-back'],
    check: { type: 'value-equals', value: 'fix auth ' },
    variants: [
      {
        initialValue: {
          en: 'fix the auth flow middleware',
          zh: '帮我修一下登录流程里的 middleware',
        },
        initialCursor: {
          en: 'fix the auth flow middleware'.length,
          zh: '帮我修一下登录流程里的 middleware'.length,
        },
        prompt: {
          en: 'Delete only the word "middleware" using the target shortcut.',
          zh: '用目标快捷键只删除 “middleware” 这个词。',
        },
        check: {
          type: 'value-equals',
          value: { en: 'fix the auth flow ', zh: '帮我修一下登录流程里的 ' },
        },
      },
      {
        initialValue: {
          en: 'debug the dashboard cache invalidation',
          zh: '帮我 debug 仪表盘里的 cache-invalidation',
        },
        initialCursor: {
          en: 'debug the dashboard cache invalidation'.length,
          zh: '帮我 debug 仪表盘里的 cache-invalidation'.length,
        },
        prompt: {
          en: 'Delete only the word "invalidation" using the target shortcut.',
          zh: '用目标快捷键只删除 “cache-invalidation” 这个词。',
        },
        check: {
          type: 'value-equals',
          value: { en: 'debug the dashboard cache ', zh: '帮我 debug 仪表盘里的 ' },
        },
      },
      {
        initialValue: {
          en: 'repair the flaky websocket reconnect',
          zh: '帮我修复不稳定的 websocket-reconnect',
        },
        initialCursor: {
          en: 'repair the flaky websocket reconnect'.length,
          zh: '帮我修复不稳定的 websocket-reconnect'.length,
        },
        prompt: {
          en: 'Delete only the word "reconnect" using the target shortcut.',
          zh: '用目标快捷键只删除 “websocket-reconnect” 这个词。',
        },
        check: {
          type: 'value-equals',
          value: { en: 'repair the flaky websocket ', zh: '帮我修复不稳定的 ' },
        },
      },
      {
        initialValue: {
          en: 'simplify the checkout state machine',
          zh: '帮我简化结账流程里的 state-machine',
        },
        initialCursor: {
          en: 'simplify the checkout state machine'.length,
          zh: '帮我简化结账流程里的 state-machine'.length,
        },
        prompt: {
          en: 'Delete only the word "machine" using the target shortcut.',
          zh: '用目标快捷键只删除 “state-machine” 这个词。',
        },
        check: {
          type: 'value-equals',
          value: { en: 'simplify the checkout state ', zh: '帮我简化结账流程里的 ' },
        },
      },
    ],
  },
  {
    id: 'delete-to-end',
    title: { en: 'Trim the tail', zh: '裁掉尾部' },
    prompt: { en: 'Delete everything after "refactor" while keeping the word itself.', zh: '保留 “refactor”，删除它后面的所有内容。' },
    initialValue: 'refactor stale cache layer',
    initialCursor: 'refactor'.length,
    targetKeymapId: 'kill-to-end',
    expectedActions: ['kill-to-end'],
    check: { type: 'value-equals', value: 'refactor' },
    variants: [
      {
        initialValue: {
          en: 'refactor this modal state logic without changing behavior',
          zh: '重构这个弹窗状态逻辑，不要改变现有行为',
        },
        prompt: {
          en: 'Keep "refactor" and delete everything after it.',
          zh: '保留“重构”，删除它后面的所有内容。',
        },
        initialCursor: { en: 'refactor'.length, zh: '重构'.length },
        check: { type: 'value-equals', value: { en: 'refactor', zh: '重构' } },
      },
      {
        initialValue: {
          en: 'debug why login redirects back to the same page',
          zh: '排查为什么登录后又跳回同一个页面',
        },
        prompt: {
          en: 'Keep "debug" and delete everything after it.',
          zh: '保留“排查”，删除它后面的所有内容。',
        },
        initialCursor: { en: 'debug'.length, zh: '排查'.length },
        check: { type: 'value-equals', value: { en: 'debug', zh: '排查' } },
      },
      {
        initialValue: {
          en: 'audit the invoice retry worker for duplicate charges',
          zh: '审查 invoice retry worker 是否会造成重复扣费',
        },
        prompt: {
          en: 'Keep "audit" and delete everything after it.',
          zh: '保留“审查”，删除它后面的所有内容。',
        },
        initialCursor: { en: 'audit'.length, zh: '审查'.length },
        check: { type: 'value-equals', value: { en: 'audit', zh: '审查' } },
      },
      {
        initialValue: {
          en: 'explain the token refresh race in plain language',
          zh: '用简单语言解释 token refresh race',
        },
        prompt: {
          en: 'Keep "explain" and delete everything after it.',
          zh: '保留“用简单语言解释”，删除它后面的所有内容。',
        },
        initialCursor: { en: 'explain'.length, zh: '用简单语言解释'.length },
        check: { type: 'value-equals', value: { en: 'explain', zh: '用简单语言解释' } },
      },
    ],
  },
  {
    id: 'delete-line',
    title: { en: 'Clear the prompt', zh: '清空 prompt' },
    prompt: { en: 'Delete the whole prompt in one action.', zh: '用一次操作删除整个 prompt。' },
    initialValue: 'this needs to disappear',
    initialCursor: 'this needs to disappear'.length,
    targetKeymapId: 'kill-line',
    expectedActions: ['kill-line'],
    check: { type: 'value-equals', value: '' },
    variants: [
      {
        initialValue: {
          en: 'ignore that idea and start the prompt over',
          zh: '忽略刚才那个想法，重新写这个 prompt',
        },
        check: { type: 'value-equals', value: '' },
      },
      {
        initialValue: {
          en: 'discard this messy debugging request',
          zh: '丢掉这个混乱的 debug 请求',
        },
        check: { type: 'value-equals', value: '' },
      },
      {
        initialValue: {
          en: 'wrong branch context start again',
          zh: '上下文分支错了，重新开始',
        },
        check: { type: 'value-equals', value: '' },
      },
      {
        initialValue: {
          en: 'rewrite this as a focused agent task',
          zh: '把这个重新写成聚焦的 agent 任务',
        },
        check: { type: 'value-equals', value: '' },
      },
    ],
  },
  {
    id: 'insert-newline',
    title: { en: 'Make it multiline', zh: '变成多行' },
    prompt: { en: 'Insert a new line without submitting the prompt.', zh: '插入新行，但不要提交 prompt。' },
    initialValue: 'explain the bug',
    initialCursor: 'explain the bug'.length,
    targetKeymapId: 'newline',
    expectedActions: ['newline'],
    check: { type: 'contains-newline' },
    variants: [
      {
        initialValue: {
          en: 'explain the bug',
          zh: '解释这个 bug',
        },
        check: { type: 'contains-newline' },
      },
      {
        initialValue: {
          en: 'summarize the fix',
          zh: '总结这个修复方案',
        },
        check: { type: 'contains-newline' },
      },
      {
        initialValue: {
          en: 'write a test plan',
          zh: '写一份测试计划',
        },
        check: { type: 'contains-newline' },
      },
      {
        initialValue: {
          en: 'compare both approaches',
          zh: '比较这两个方案',
        },
        check: { type: 'contains-newline' },
      },
    ],
  },
  {
    id: 'history-search',
    title: { en: 'Open history search', zh: '打开历史搜索' },
    prompt: { en: 'Open reverse history search.', zh: '打开反向历史搜索。' },
    initialValue: '',
    targetKeymapId: 'history-search',
    expectedActions: ['history-search'],
    check: { type: 'history-search-open' },
  },
]
