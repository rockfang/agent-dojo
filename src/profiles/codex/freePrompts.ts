import type { LocalizedText } from '../../i18n/messages'

export const freePracticePrompts: LocalizedText[] = [
  {
    en: 'review this component state logic and focus on user-visible issues',
    zh: '帮我 review 这个组件的状态逻辑，优先找用户可见的问题',
  },
  {
    en: 'turn this product note into concise developer-facing documentation',
    zh: '把这段产品说明改成简洁的开发者文档',
  },
  {
    en: 'inspect this error log and list the most likely root causes',
    zh: '分析这段错误日志，列出最可能的根因',
  },
  {
    en: 'write boundary tests for the checkout discount calculation',
    zh: '给结账折扣计算逻辑补一组边界条件测试',
  },
  {
    en: 'refactor this settings panel without changing the public behavior',
    zh: '重构这个设置面板，但不要改变对用户可见的行为',
  },
]
