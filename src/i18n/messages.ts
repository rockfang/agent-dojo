export type Locale = 'en' | 'zh'

export type LocalizedText = Record<Locale, string>

export const messages = {
  appTitle: {
    en: 'Keyboard Flow Trainer',
    zh: 'AI CLI 操作训练',
  },
  practiceMode: {
    en: 'Practice mode',
    zh: '练习模式',
  },
  drill: {
    en: 'Lesson Practice',
    zh: '关卡练习',
  },
  zen: {
    en: 'Free Practice',
    zh: '自由练习',
  },
  zenTerminal: {
    en: 'Free Practice',
    zh: '自由练习',
  },
  bestFlow: {
    en: 'Best flow',
    zh: '最佳连击',
  },
  cleared: {
    en: 'cleared',
    zh: '已完成',
  },
  target: {
    en: 'Target',
    zh: '目标',
  },
  noScore: {
    en: 'No score',
    zh: '无评分',
  },
  keepPromptMoving: {
    en: 'Edit freely. Submit prompts, recall history, and search previous inputs.',
    zh: '自由编辑 prompt，提交到历史，练习调出和搜索历史输入。',
  },
  freeHint: {
    en: 'Try the same shortcuts without a target: move, trim, clear, submit, recall.',
    zh: '没有固定目标，可以练习移动、删除、清空、提交和历史召回。',
  },
  reference: {
    en: 'Reference',
    zh: '参考',
  },
  keymap: {
    en: 'Keymap',
    zh: '快捷键',
  },
  themeDark: {
    en: 'Dark',
    zh: '深色',
  },
  themeLight: {
    en: 'Light',
    zh: '浅色',
  },
  cheatsheet: {
    en: 'Cheatsheet',
    zh: '快捷键表',
  },
  hint: {
    en: 'Hint',
    zh: '提示',
  },
  currentShortcut: {
    en: 'Current shortcut',
    zh: '当前快捷键',
  },
  allShortcuts: {
    en: 'All shortcuts',
    zh: '全部快捷键',
  },
  practiceGuide: {
    en: 'Practice guide',
    zh: '练习指南',
  },
  hide: {
    en: 'Hide',
    zh: '隐藏',
  },
  show: {
    en: 'Show',
    zh: '显示',
  },
  enterHistoryHint: {
    en: 'Save input for history recall',
    zh: '保存当前输入，之后可用历史召回',
  },
  close: {
    en: 'Close',
    zh: '关闭',
  },
  targetHighlighted: {
    en: 'target highlighted',
    zh: '目标已高亮',
  },
  bindings: {
    en: 'bindings',
    zh: '个快捷键',
  },
  categoryMovement: {
    en: 'Movement',
    zh: '移动',
  },
  categoryEditing: {
    en: 'Editing',
    zh: '编辑',
  },
  categoryHistory: {
    en: 'History',
    zh: '历史',
  },
  categorySession: {
    en: 'Session',
    zh: '会话',
  },
  ready: {
    en: 'READY',
    zh: '准备',
  },
  readyDetail: {
    en: 'Find the shortest keyboard path.',
    zh: '找到最短的键盘路径。',
  },
  zenLabel: {
    en: 'FREE',
    zh: '自由练习',
  },
  zenDetail: {
    en: 'No score. Just keep the prompt moving.',
    zh: '没有评分，只保持输入节奏。',
  },
  clearLabel: {
    en: 'CLEAR',
    zh: '清屏',
  },
  clearDetail: {
    en: 'Feedback cleared.',
    zh: '反馈已清空。',
  },
  miss: {
    en: 'MISS',
    zh: '中断',
  },
  interruptDetail: {
    en: 'Attempt interrupted.',
    zh: '本轮练习已中断。',
  },
  perfect: {
    en: 'PERFECT',
    zh: '完美',
  },
  clean: {
    en: 'CLEAN',
    zh: '通过',
  },
  logMode: {
    en: 'Mode',
    zh: '模式',
  },
  logDrillSelected: {
    en: 'Drill flow selected.',
    zh: '已进入节奏练习。',
  },
  logZenSelected: {
    en: 'Free practice selected.',
    zh: '已进入自由练习。',
  },
  logLesson: {
    en: 'Lesson',
    zh: '关卡',
  },
  logLoaded: {
    en: 'Loaded',
    zh: '已载入',
  },
  logSubmit: {
    en: 'Submit',
    zh: '提交',
  },
  emptyPromptIgnored: {
    en: 'Empty prompt ignored.',
    zh: '空 prompt 已忽略。',
  },
  promptAddedToHistory: {
    en: 'Prompt added to history.',
    zh: 'Prompt 已加入历史。',
  },
  logHistory: {
    en: 'History',
    zh: '历史',
  },
  reverseSearchOpened: {
    en: 'Reverse search opened.',
    zh: '已打开反向历史搜索。',
  },
  logInterrupt: {
    en: 'Interrupt',
    zh: '中断',
  },
  logExit: {
    en: 'Exit',
    zh: '退出',
  },
  exitHintEmpty: {
    en: 'Press again in a real CLI to exit.',
    zh: '在真实 CLI 中再次按下会退出。',
  },
  exitHintIgnored: {
    en: 'Exit hint ignored while prompt has text.',
    zh: 'Prompt 有内容时不会触发退出提示。',
  },
  logShortcut: {
    en: 'Shortcut',
    zh: '快捷键',
  },
  historyPromptRestored: {
    en: 'History prompt restored.',
    zh: '已恢复历史 prompt。',
  },
  logPass: {
    en: 'Pass',
    zh: '通过',
  },
  previousPromptLoaded: {
    en: 'Previous prompt loaded.',
    zh: '已载入上一条 prompt。',
  },
  nextPromptLoaded: {
    en: 'Next prompt loaded.',
    zh: '已载入下一条 prompt。',
  },
  reverseISearch: {
    en: 'reverse-i-search',
    zh: '反向历史搜索',
  },
  noMatchingPrompts: {
    en: 'No matching prompts.',
    zh: '没有匹配的 prompt。',
  },
  terminalInterrupt: {
    en: 'interrupt',
    zh: '中断',
  },
  terminalPass: {
    en: 'pass',
    zh: '通过',
  },
  nextNow: {
    en: 'Next',
    zh: '下一关',
  },
  previousLesson: {
    en: 'Prev',
    zh: '上一关',
  },
  resetLesson: {
    en: 'Reset',
    zh: '重置',
  },
  nextExample: {
    en: 'Next example',
    zh: '换一句',
  },
  enterIgnoredInDrill: {
    en: 'Enter is disabled in drills. Use the target shortcut.',
    zh: '练习模式下 Enter 不提交，请使用目标快捷键。',
  },
  secondsUnit: {
    en: 's',
    zh: '秒',
  },
} satisfies Record<string, LocalizedText>

export type MessageKey = keyof typeof messages

export function text(value: LocalizedText, locale: Locale) {
  return value[locale]
}
