import { describe, expect, it } from 'vitest'
import { defaultPreferences, loadPreferences, savePreferences } from './preferences'

describe('preferences', () => {
  it('returns defaults without storage data', () => {
    expect(loadPreferences(createMemoryStorage())).toEqual(defaultPreferences)
  })

  it('loads valid stored preferences', () => {
    const storage = createMemoryStorage()
    savePreferences(
      {
        freeGuideVisible: false,
        locale: 'en',
        mode: 'free',
        theme: 'light',
      },
      storage,
    )

    expect(loadPreferences(storage)).toEqual({
      freeGuideVisible: false,
      locale: 'en',
      mode: 'free',
      theme: 'light',
    })
  })

  it('falls back on invalid preference values', () => {
    const storage = createMemoryStorage()
    storage.setItem(
      'agent-dojo:prefs',
      JSON.stringify({
        freeGuideVisible: 'no',
        locale: 'fr',
        mode: 'challenge',
        theme: 'solarized',
      }),
    )

    expect(loadPreferences(storage)).toEqual(defaultPreferences)
  })
})

function createMemoryStorage(): Storage {
  const items = new Map<string, string>()
  return {
    clear: () => items.clear(),
    getItem: (key: string) => items.get(key) ?? null,
    key: (index: number) => Array.from(items.keys())[index] ?? null,
    get length() {
      return items.size
    },
    removeItem: (key: string) => {
      items.delete(key)
    },
    setItem: (key: string, value: string) => {
      items.set(key, value)
    },
  }
}
