import type { LocalizedText } from '../../i18n/messages'

export type KeymapCategory = 'movement' | 'editing' | 'history' | 'session'

export type KeymapRule = {
  id: string
  label: LocalizedText
  shortcut: string
  description: LocalizedText
  category: KeymapCategory
}

export const codexKeymaps: KeymapRule[] = [
  {
    id: 'line-start',
    label: { en: 'Line start', zh: '行首' },
    shortcut: 'Ctrl + A',
    description: { en: 'Move cursor to the beginning of the prompt.', zh: '把光标移动到 prompt 开头。' },
    category: 'movement',
  },
  {
    id: 'line-end',
    label: { en: 'Line end', zh: '行尾' },
    shortcut: 'Ctrl + E',
    description: { en: 'Move cursor to the end of the prompt.', zh: '把光标移动到 prompt 末尾。' },
    category: 'movement',
  },
  {
    id: 'kill-line',
    label: { en: 'Delete line', zh: '删除整行' },
    shortcut: 'Ctrl + U',
    description: { en: 'Delete everything in the current prompt.', zh: '删除当前 prompt 的全部内容。' },
    category: 'editing',
  },
  {
    id: 'kill-to-end',
    label: { en: 'Delete to end', zh: '删除到行尾' },
    shortcut: 'Ctrl + K',
    description: { en: 'Delete from the cursor to the end of the prompt.', zh: '删除从光标到 prompt 末尾的内容。' },
    category: 'editing',
  },
  {
    id: 'delete-word-back',
    label: { en: 'Delete previous word', zh: '删除前一个词' },
    shortcut: 'Ctrl + W',
    description: { en: 'Delete the word before the cursor.', zh: '删除光标前的一个单词。' },
    category: 'editing',
  },
  {
    id: 'newline',
    label: { en: 'New line', zh: '换行' },
    shortcut: 'Shift + Enter / Ctrl + J',
    description: { en: 'Insert a new line without submitting.', zh: '插入新行，但不提交 prompt。' },
    category: 'editing',
  },
  {
    id: 'history-prev',
    label: { en: 'Previous prompt', zh: '上一条 prompt' },
    shortcut: 'Arrow Up',
    description: { en: 'Move backward through prompt history.', zh: '在 prompt 历史中向前切换。' },
    category: 'history',
  },
  {
    id: 'history-next',
    label: { en: 'Next prompt', zh: '下一条 prompt' },
    shortcut: 'Arrow Down',
    description: { en: 'Move forward through prompt history.', zh: '在 prompt 历史中向后切换。' },
    category: 'history',
  },
  {
    id: 'history-search',
    label: { en: 'Search history', zh: '搜索历史' },
    shortcut: 'Ctrl + R',
    description: { en: 'Search prompts that were submitted earlier.', zh: '搜索之前提交过的 prompt。' },
    category: 'history',
  },
  {
    id: 'clear-screen',
    label: { en: 'Clear feedback', zh: '清空反馈' },
    shortcut: 'Ctrl + L',
    description: { en: 'Clear the feedback and action log.', zh: '清空反馈和最近操作记录。' },
    category: 'session',
  },
  {
    id: 'interrupt',
    label: { en: 'Interrupt', zh: '中断' },
    shortcut: 'Ctrl + C',
    description: { en: 'Cancel the current run or focused lesson attempt.', zh: '取消当前运行或本轮练习。' },
    category: 'session',
  },
  {
    id: 'exit-hint',
    label: { en: 'Exit hint', zh: '退出提示' },
    shortcut: 'Ctrl + D',
    description: { en: 'Show the exit hint when the prompt is empty.', zh: '当 prompt 为空时显示退出提示。' },
    category: 'session',
  },
]

export function isKeymapAvailable(keymapId: string, isWindows = false) {
  return !(isWindows && keymapId === 'delete-word-back')
}
