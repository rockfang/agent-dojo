import { describe, expect, it } from 'vitest'
import { applyEditorAction, getKeyAction } from './keymapEngine'

describe('keymap editor actions', () => {
  it('moves to line boundaries', () => {
    expect(applyEditorAction({ value: 'review login form', cursor: 17 }, 'line-start')).toEqual({
      value: 'review login form',
      cursor: 0,
    })
    expect(applyEditorAction({ value: 'review login form', cursor: 0 }, 'line-end')).toEqual({
      value: 'review login form',
      cursor: 17,
    })
  })

  it('deletes the full prompt', () => {
    expect(applyEditorAction({ value: 'rewrite this prompt', cursor: 7 }, 'kill-line')).toEqual({
      value: '',
      cursor: 0,
    })
  })

  it('deletes from cursor to end', () => {
    expect(applyEditorAction({ value: 'refactor modal state', cursor: 8 }, 'kill-to-end')).toEqual({
      value: 'refactor',
      cursor: 8,
    })
  })

  it('deletes the previous whitespace-delimited token', () => {
    expect(
      applyEditorAction(
        { value: '帮我 debug 仪表盘里的 cache-invalidation', cursor: '帮我 debug 仪表盘里的 cache-invalidation'.length },
        'delete-word-back',
      ),
    ).toEqual({
      value: '帮我 debug 仪表盘里的 ',
      cursor: '帮我 debug 仪表盘里的 '.length,
    })
  })

  it('inserts a newline without replacing content', () => {
    expect(applyEditorAction({ value: 'write test plan', cursor: 5 }, 'newline')).toEqual({
      value: 'write\n test plan',
      cursor: 6,
    })
  })

  it('maps Shift+Enter and Ctrl+J to newline', () => {
    expect(getKeyAction({ key: 'Enter', shiftKey: true } as KeyboardEvent)).toBe('newline')
    expect(getKeyAction({ key: 'j', ctrlKey: true } as KeyboardEvent)).toBe('newline')
  })

  it('maps Ctrl+W to delete the previous word', () => {
    expect(getKeyAction({ key: 'w', ctrlKey: true } as KeyboardEvent)).toBe('delete-word-back')
  })
})
