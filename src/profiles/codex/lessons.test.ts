import { describe, expect, it } from 'vitest'
import type { LocalizedText, Locale } from '../../i18n/messages'
import { applyEditorAction, type KeyAction } from '../../utils/keymapEngine'
import { codexLessons, type Lesson, type LessonCheck, type LessonVariant } from './lessons'

describe('Codex lessons', () => {
  it('keeps localized value-equals variants completable with one target action', () => {
    for (const lesson of codexLessons) {
      if (lesson.targetKeymapId === 'history-search') continue

      for (const locale of ['zh', 'en'] as const) {
        for (const variant of lesson.variants ?? [undefined]) {
          const exercise = readExercise(lesson, variant, locale)
          const next = applyEditorAction(
            { value: exercise.initialValue, cursor: exercise.initialCursor },
            lesson.targetKeymapId as KeyAction,
          )

          expect(isComplete(exercise.check, next.value, next.cursor, locale), describeCase(lesson, variant, locale)).toBe(true)
        }
      }
    }
  })

  it('does not hardcode mismatched target words in delete-word prompts', () => {
    const lesson = codexLessons.find((item) => item.id === 'delete-previous-word')
    expect(lesson).toBeDefined()

    const zhPrompts = lesson?.variants?.map((variant) => variant.prompt?.zh) ?? []
    expect(zhPrompts).toEqual([
      '用目标快捷键只删除 “middleware” 这个词。',
      '用目标快捷键只删除 “cache-invalidation” 这个词。',
      '用目标快捷键只删除 “websocket-reconnect” 这个词。',
      '用目标快捷键只删除 “state-machine” 这个词。',
    ])
  })
})

type Exercise = {
  initialValue: string
  initialCursor: number
  check: LessonCheck
}

function readExercise(lesson: Lesson, variant: LessonVariant | undefined, locale: Locale): Exercise {
  const initialValue = localize(variant?.initialValue ?? lesson.initialValue, locale)
  return {
    initialValue,
    initialCursor: readCursor(variant?.initialCursor ?? lesson.initialCursor, initialValue, locale),
    check: variant?.check ?? lesson.check,
  }
}

function isComplete(check: LessonCheck, value: string, cursor: number, locale: Locale) {
  if (check.type === 'value-equals') return value === localize(check.value, locale)
  if (check.type === 'cursor-at') return check.position === 'start' ? cursor === 0 : cursor === value.length
  if (check.type === 'contains-newline') return value.includes('\n')
  if (check.type === 'history-search-open') return true
  return false
}

function localize(value: string | LocalizedText, locale: Locale) {
  return typeof value === 'string' ? value : value[locale]
}

function readCursor(cursor: number | Partial<Record<Locale, number>> | undefined, initialValue: string, locale: Locale) {
  if (typeof cursor === 'number') return cursor
  return cursor?.[locale] ?? initialValue.length
}

function describeCase(lesson: Lesson, variant: LessonVariant | undefined, locale: Locale) {
  return `${lesson.id} ${locale} ${localize(variant?.initialValue ?? lesson.initialValue, locale)}`
}
