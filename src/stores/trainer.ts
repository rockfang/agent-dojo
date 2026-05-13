import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { codexLessons, type Lesson, type LessonCheck } from '../profiles/codex/lessons'
import { isKeymapAvailable } from '../profiles/codex/keymaps'
import { freePracticePrompts } from '../profiles/codex/freePrompts'
import { applyEditorAction, type KeyAction } from '../utils/keymapEngine'
import { nextHistoryIndex, previousHistoryIndex, searchHistory } from '../utils/history'
import { loadPreferences, savePreferences } from '../utils/preferences'
import { scoreLesson } from '../utils/scoring'
import { messages, text, type Locale, type MessageKey, type LocalizedText } from '../i18n/messages'
import { isWindowsPlatform } from '../utils/platform'

export type PracticeMode = 'free' | 'lesson'
export type ThemeMode = 'dark' | 'light'

export type ActionEntry = {
  id: number
  label: string
  detail: string
  timestamp: string
  tone: 'neutral' | 'success' | 'warning'
}

export type FlowFeedback = {
  label: string
  detail: string
  tone: 'idle' | 'clean' | 'perfect' | 'miss'
}

export const useTrainerStore = defineStore('trainer', () => {
  const preferences = loadPreferences()
  const lessons = codexLessons.filter((lesson) => isKeymapAvailable(lesson.targetKeymapId, isWindowsPlatform()))
  const locale = ref<Locale>(preferences.locale)
  const theme = ref<ThemeMode>(preferences.theme)
  const mode = ref<PracticeMode>(preferences.mode)
  const lessonIndex = ref(0)
  const value = ref(lessons[0]?.initialValue ?? '')
  const cursor = ref(lessons[0]?.initialCursor ?? lessons[0]?.initialValue.length ?? 0)
  const history = ref<string[]>([
    'explain failing auth tests',
    'refactor cache invalidation path',
    'summarize this diff and propose fixes',
  ])
  const historyIndex = ref<number | null>(null)
  const historySearchOpen = ref(false)
  const historySearchQuery = ref('')
  const usedActions = ref<KeyAction[]>([])
  const lessonVariantIndices = ref<Record<string, number>>({})
  const freePromptIndex = ref(-1)
  const actionLog = ref<ActionEntry[]>([])
  const attemptStartedAt = ref<number | null>(null)
  const flowFeedback = ref<FlowFeedback>({
    label: messages.ready.zh,
    detail: messages.readyDetail.zh,
    tone: 'idle',
  })
  const combo = ref(0)
  const bestCombo = ref(0)
  const completedLessonIds = ref<Set<string>>(new Set())
  const interrupted = ref(false)
  const lessonLocked = ref(false)
  const advanceCountdown = ref<number | null>(null)
  const freeGuideVisible = ref(preferences.freeGuideVisible)
  let advanceTimer: number | undefined
  let countdownTimer: number | undefined

  const currentLesson = computed(() => lessons[lessonIndex.value])
  const currentExercise = computed(() => {
    const lesson = currentLesson.value
    const variantIndex = lessonVariantIndices.value[lesson.id] ?? 0
    const variant = lesson.variants?.[variantIndex]
    const initialValue = variant ? localizeVariantText(variant.initialValue) : lesson.initialValue
    return {
      ...lesson,
      prompt: variant?.prompt ?? lesson.prompt,
      initialValue,
      initialCursor: readVariantCursor(variant?.initialCursor, initialValue, lesson.initialCursor),
      check: variant?.check ?? lesson.check,
    }
  })
  const filteredHistory = computed(() => searchHistory(history.value, historySearchQuery.value))
  const progress = computed(() => ({
    completed: completedLessonIds.value.size,
    total: lessons.length,
  }))

  function t(key: MessageKey) {
    return messages[key][locale.value]
  }

  function localize(value: LocalizedText) {
    return text(value, locale.value)
  }

  function toggleLocale() {
    locale.value = locale.value === 'en' ? 'zh' : 'en'
    persistPreferences()
    refreshLocalizedState()
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    persistPreferences()
  }

  function refreshLocalizedState() {
    if (mode.value === 'free') {
      value.value = localize(freePracticePrompts[Math.max(0, freePromptIndex.value)])
      cursor.value = value.value.length
      flowFeedback.value = {
        label: t('zenLabel'),
        detail: t('zenDetail'),
        tone: 'idle',
      }
      return
    }

    if (!lessonLocked.value) {
      value.value = currentExercise.value.initialValue
      cursor.value = currentExercise.value.initialCursor ?? currentExercise.value.initialValue.length
      flowFeedback.value = {
        label: t('ready'),
        detail: localize(currentExercise.value.prompt),
        tone: 'idle',
      }
    }
  }

  function setMode(nextMode: PracticeMode) {
    mode.value = nextMode
    persistPreferences()
    clearAdvanceTimer()
    historySearchOpen.value = false
    interrupted.value = false
    lessonLocked.value = false
    if (nextMode === 'lesson') {
      resetLesson()
    } else {
      chooseNextFreePrompt()
      loadFreePrompt()
      flowFeedback.value = {
        label: t('zenLabel'),
        detail: t('zenDetail'),
        tone: 'idle',
      }
    }
    log(t('logMode'), nextMode === 'lesson' ? t('logDrillSelected') : t('logZenSelected'), 'neutral')
  }

  function resetLesson() {
    clearAdvanceTimer()
    if (mode.value === 'free') {
      loadFreePrompt()
      flowFeedback.value = {
        label: t('zenLabel'),
        detail: t('zenDetail'),
        tone: 'idle',
      }
      return
    }

    ensureLessonVariant()
    loadCurrentLessonExercise()
  }

  function nextExample() {
    clearAdvanceTimer()
    if (mode.value === 'free') {
      chooseNextFreePrompt()
      loadFreePrompt()
      flowFeedback.value = {
        label: t('zenLabel'),
        detail: t('zenDetail'),
        tone: 'idle',
      }
      return
    }

    chooseNextLessonVariant()
    loadCurrentLessonExercise()
  }

  function loadCurrentLessonExercise() {
    const lesson = currentExercise.value
    value.value = lesson.initialValue
    cursor.value = lesson.initialCursor ?? lesson.initialValue.length
    usedActions.value = []
    attemptStartedAt.value = null
    historySearchOpen.value = false
    historySearchQuery.value = ''
    interrupted.value = false
    lessonLocked.value = false
    flowFeedback.value = {
      label: t('ready'),
      detail: localize(lesson.prompt),
      tone: 'idle',
    }
  }

  function selectLesson(index: number) {
    lessonIndex.value = index
    mode.value = 'lesson'
    resetLesson()
    log(t('logLesson'), `${t('logLoaded')} "${localize(currentLesson.value.title)}".`, 'neutral')
  }

  function nextLesson() {
    clearAdvanceTimer()
    lessonIndex.value = (lessonIndex.value + 1) % lessons.length
    resetLesson()
  }

  function previousLesson() {
    clearAdvanceTimer()
    lessonIndex.value = (lessonIndex.value - 1 + lessons.length) % lessons.length
    resetLesson()
  }

  function setValue(nextValue: string, nextCursor?: number) {
    if (lessonLocked.value) return
    value.value = nextValue
    cursor.value = clampCursor(nextCursor ?? nextValue.length)
    beginAttempt()
    evaluateLesson()
  }

  function setCursor(nextCursor: number) {
    cursor.value = clampCursor(nextCursor)
  }

  function submitPrompt() {
    if (mode.value === 'lesson') {
      log(t('logSubmit'), t('enterIgnoredInDrill'), 'neutral')
      return
    }

    const prompt = value.value.trim()
    if (!prompt) {
      log(t('logSubmit'), t('emptyPromptIgnored'), 'warning')
      return
    }
    history.value.push(value.value)
    historyIndex.value = null
    value.value = ''
    cursor.value = 0
    log(t('logSubmit'), t('promptAddedToHistory'), 'success')
  }

  function applyAction(action: KeyAction) {
    if (lessonLocked.value && mode.value === 'lesson') return
    beginAttempt()
    usedActions.value.push(action)
    interrupted.value = false

    if (action === 'history-prev' || action === 'history-next') {
      applyHistoryAction(action)
      return
    }

    if (action === 'history-search') {
      historySearchOpen.value = true
      historySearchQuery.value = ''
      log(t('logHistory'), t('reverseSearchOpened'), 'neutral')
      evaluateLesson()
      return
    }

    if (action === 'clear-screen') {
      actionLog.value = []
      flowFeedback.value = { label: t('clearLabel'), detail: t('clearDetail'), tone: 'idle' }
      return
    }

    if (action === 'interrupt') {
      interrupted.value = true
      historySearchOpen.value = false
      combo.value = 0
      flowFeedback.value = { label: t('miss'), detail: t('interruptDetail'), tone: 'miss' }
      log(t('logInterrupt'), t('interruptDetail'), 'warning')
      return
    }

    if (action === 'exit-hint') {
      const detail = value.value.length === 0 ? t('exitHintEmpty') : t('exitHintIgnored')
      log(t('logExit'), detail, value.value.length === 0 ? 'warning' : 'neutral')
      return
    }

    const next = applyEditorAction({ value: value.value, cursor: cursor.value }, action)
    value.value = next.value
    cursor.value = next.cursor
    historyIndex.value = null
    log(t('logShortcut'), describeAction(action, locale.value), 'neutral')
    evaluateLesson()
  }

  function chooseHistoryItem(item: string) {
    value.value = item
    cursor.value = item.length
    historySearchOpen.value = false
    historySearchQuery.value = ''
    historyIndex.value = null
    log(t('logHistory'), t('historyPromptRestored'), 'success')
  }

  function updateHistorySearchQuery(query: string) {
    historySearchQuery.value = query
  }

  function closeHistorySearch() {
    historySearchOpen.value = false
  }

  function evaluateLesson() {
    if (mode.value !== 'lesson' || lessonLocked.value) return
    const lesson = currentExercise.value
    const success = isLessonComplete(lesson)
    if (!success) return

    lessonLocked.value = true
    completedLessonIds.value = new Set(completedLessonIds.value).add(lesson.id)
    const score = scoreLesson({
      lesson,
      usedActions: usedActions.value,
      startedAt: attemptStartedAt.value,
      completedAt: performance.now(),
      success,
    })
    combo.value += 1
    bestCombo.value = Math.max(bestCombo.value, combo.value)
    const expectedOnly = usedActions.value.length === lesson.expectedActions.length
    flowFeedback.value = {
      label: expectedOnly && score.speed >= 82 ? t('perfect') : t('clean'),
      detail: combo.value >= 2 ? `FLOW x${combo.value}` : `${score.total} pts`,
      tone: expectedOnly ? 'perfect' : 'clean',
    }
    log(t('logPass'), `${localize(lesson.title)} · ${flowFeedback.value.detail}`, 'success')
    startAdvanceCountdown()
  }

  function isLessonComplete(lesson: Lesson) {
    const expectedUsed = lesson.expectedActions.every((action) => usedActions.value.includes(action as KeyAction))
    if (!expectedUsed) return false

    if (lesson.check.type === 'value-equals') return value.value === readCheckValue(lesson.check)
    if (lesson.check.type === 'cursor-at') {
      return lesson.check.position === 'start' ? cursor.value === 0 : cursor.value === value.value.length
    }
    if (lesson.check.type === 'contains-newline') return value.value.includes('\n')
    if (lesson.check.type === 'history-search-open') return historySearchOpen.value
    return false
  }

  function applyHistoryAction(action: 'history-prev' | 'history-next') {
    historyIndex.value =
      action === 'history-prev'
        ? previousHistoryIndex(historyIndex.value, history.value.length)
        : nextHistoryIndex(historyIndex.value, history.value.length)

    value.value = historyIndex.value === null ? '' : history.value[historyIndex.value]
    cursor.value = value.value.length
    log(t('logHistory'), action === 'history-prev' ? t('previousPromptLoaded') : t('nextPromptLoaded'), 'neutral')
    evaluateLesson()
  }

  function beginAttempt() {
    if (mode.value === 'lesson' && attemptStartedAt.value === null) {
      attemptStartedAt.value = performance.now()
    }
  }

  function clearAdvanceTimer() {
    if (advanceTimer === undefined) return
    window.clearTimeout(advanceTimer)
    advanceTimer = undefined
    if (countdownTimer !== undefined) {
      window.clearInterval(countdownTimer)
      countdownTimer = undefined
    }
    advanceCountdown.value = null
  }

  function startAdvanceCountdown() {
    clearAdvanceTimer()
    advanceCountdown.value = 2
    countdownTimer = window.setInterval(() => {
      if (advanceCountdown.value === null) return
      advanceCountdown.value -= 1
      if (advanceCountdown.value <= 0) {
        nextLesson()
      }
    }, 1000)
    advanceTimer = window.setTimeout(() => {
      nextLesson()
    }, 2000)
  }

  function ensureLessonVariant() {
    const lesson = currentLesson.value
    if (lessonVariantIndices.value[lesson.id] !== undefined) return
    lessonVariantIndices.value = { ...lessonVariantIndices.value, [lesson.id]: 0 }
  }

  function chooseNextLessonVariant() {
    const lesson = currentLesson.value
    const count = lesson.variants?.length ?? 0
    if (count <= 1) {
      lessonVariantIndices.value = { ...lessonVariantIndices.value, [lesson.id]: 0 }
      return
    }

    const previous = lessonVariantIndices.value[lesson.id] ?? -1
    const next = (previous + 1) % count
    lessonVariantIndices.value = { ...lessonVariantIndices.value, [lesson.id]: next }
  }

  function localizeVariantText(valueToRead: string | LocalizedText) {
    return typeof valueToRead === 'string' ? valueToRead : localize(valueToRead)
  }

  function readVariantCursor(
    cursorToRead: number | Partial<Record<Locale, number>> | undefined,
    initialValue: string,
    fallback?: number,
  ) {
    if (typeof cursorToRead === 'number') return cursorToRead
    if (cursorToRead) return cursorToRead[locale.value] ?? initialValue.length
    return fallback ?? initialValue.length
  }

  function readCheckValue(check: Extract<LessonCheck, { type: 'value-equals' }>) {
    return typeof check.value === 'string' ? check.value : localize(check.value)
  }

  function chooseNextFreePrompt() {
    freePromptIndex.value = (freePromptIndex.value + 1) % freePracticePrompts.length
  }

  function loadFreePrompt() {
    if (freePromptIndex.value < 0) {
      freePromptIndex.value = 0
    }
    value.value = localize(freePracticePrompts[freePromptIndex.value])
    cursor.value = value.value.length
    usedActions.value = []
    historySearchOpen.value = false
    historySearchQuery.value = ''
    lessonLocked.value = false
  }

  function setFreeGuideVisible(nextVisible: boolean) {
    freeGuideVisible.value = nextVisible
    persistPreferences()
  }

  function persistPreferences() {
    savePreferences({
      freeGuideVisible: freeGuideVisible.value,
      locale: locale.value,
      mode: mode.value,
      theme: theme.value,
    })
  }

  function log(label: string, detail: string, tone: ActionEntry['tone']) {
    actionLog.value.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      label,
      detail,
      timestamp: new Intl.DateTimeFormat('en', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date()),
      tone,
    })
    actionLog.value = actionLog.value.slice(0, 16)
  }

  function clampCursor(nextCursor: number) {
    return Math.max(0, Math.min(nextCursor, value.value.length))
  }

  resetLesson()

  return {
    locale,
    theme,
    mode,
    lessonIndex,
    lessons,
    currentLesson,
    currentExercise,
    value,
    cursor,
    history,
    historySearchOpen,
    historySearchQuery,
    filteredHistory,
    usedActions,
    actionLog,
    flowFeedback,
    combo,
    bestCombo,
    progress,
    interrupted,
    lessonLocked,
    advanceCountdown,
    freeGuideVisible,
    setMode,
    resetLesson,
    nextExample,
    selectLesson,
    nextLesson,
    previousLesson,
    setValue,
    setCursor,
    submitPrompt,
    applyAction,
    chooseHistoryItem,
    updateHistorySearchQuery,
    closeHistorySearch,
    t,
    localize,
    toggleLocale,
    toggleTheme,
    setFreeGuideVisible,
  }
})

function describeAction(action: KeyAction, locale: Locale) {
  const labels: Record<KeyAction, LocalizedText> = {
    'line-start': { en: 'Cursor moved to line start.', zh: '光标已移动到行首。' },
    'line-end': { en: 'Cursor moved to line end.', zh: '光标已移动到行尾。' },
    'kill-line': { en: 'Prompt cleared.', zh: 'Prompt 已清空。' },
    'kill-to-end': { en: 'Deleted from cursor to end.', zh: '已删除从光标到行尾的内容。' },
    'delete-word-back': { en: 'Deleted previous word.', zh: '已删除前一个单词。' },
    newline: { en: 'Inserted a new line.', zh: '已插入新行。' },
    'history-prev': { en: 'Loaded previous prompt.', zh: '已载入上一条 prompt。' },
    'history-next': { en: 'Loaded next prompt.', zh: '已载入下一条 prompt。' },
    'history-search': { en: 'Opened history search.', zh: '已打开历史搜索。' },
    'clear-screen': { en: 'Cleared feedback.', zh: '已清空反馈。' },
    interrupt: { en: 'Interrupted current attempt.', zh: '已中断本轮练习。' },
    'exit-hint': { en: 'Displayed exit hint.', zh: '已显示退出提示。' },
  }
  return labels[action][locale]
}
