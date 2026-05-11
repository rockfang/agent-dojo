import type { Lesson } from '../profiles/codex/lessons'

export type ScoreInput = {
  lesson: Lesson
  usedActions: string[]
  startedAt: number | null
  completedAt: number
  success: boolean
}

export type ScoreResult = {
  accuracy: number
  speed: number
  keyUsage: number
  actionsCount: number
  total: number
}

export function scoreLesson(input: ScoreInput): ScoreResult {
  const elapsedSeconds = input.startedAt
    ? Math.max(0.1, (input.completedAt - input.startedAt) / 1000)
    : 30
  const expectedCount = Math.max(1, input.lesson.expectedActions.length)
  const expectedUsed = input.lesson.expectedActions.every((action) =>
    input.usedActions.includes(action),
  )

  const accuracy = input.success ? 100 : 0
  const speed = Math.round(Math.max(0, 100 - elapsedSeconds * 8))
  const keyUsage = expectedUsed ? 100 : 0
  const actionsCount = Math.round(
    Math.max(0, 100 - Math.max(0, input.usedActions.length - expectedCount) * 18),
  )
  const total = Math.round(accuracy * 0.45 + speed * 0.2 + keyUsage * 0.25 + actionsCount * 0.1)

  return { accuracy, speed, keyUsage, actionsCount, total }
}
