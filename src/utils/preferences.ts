import type { Locale } from '../i18n/messages'
import type { PracticeMode, ThemeMode } from '../stores/trainer'

const PREFERENCES_KEY = 'agent-dojo:prefs'

export type UserPreferences = {
  freeGuideVisible: boolean
  locale: Locale
  mode: PracticeMode
  theme: ThemeMode
}

export const defaultPreferences: UserPreferences = {
  freeGuideVisible: true,
  locale: 'zh',
  mode: 'lesson',
  theme: 'dark',
}

export function loadPreferences(storage: Storage | undefined = getStorage()): UserPreferences {
  if (!storage) return defaultPreferences

  try {
    const raw = storage.getItem(PREFERENCES_KEY)
    if (!raw) return defaultPreferences

    const parsed = JSON.parse(raw) as Partial<UserPreferences>
    return {
      freeGuideVisible:
        typeof parsed.freeGuideVisible === 'boolean'
          ? parsed.freeGuideVisible
          : defaultPreferences.freeGuideVisible,
      locale: parsed.locale === 'en' || parsed.locale === 'zh' ? parsed.locale : defaultPreferences.locale,
      mode: parsed.mode === 'lesson' || parsed.mode === 'free' ? parsed.mode : defaultPreferences.mode,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : defaultPreferences.theme,
    }
  } catch {
    return defaultPreferences
  }
}

export function savePreferences(preferences: UserPreferences, storage: Storage | undefined = getStorage()) {
  storage?.setItem(PREFERENCES_KEY, JSON.stringify(preferences))
}

function getStorage() {
  if (typeof window === 'undefined') return undefined
  return window.localStorage
}
