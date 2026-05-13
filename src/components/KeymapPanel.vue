<template>
  <aside class="panel keymap-panel">
    <div class="panel-header">
      <h2>{{ trainer.mode === 'lesson' ? trainer.t('hint') : trainer.t('practiceGuide') }}</h2>
      <button
        v-if="trainer.mode === 'free'"
        class="guide-toggle"
        type="button"
        @click="trainer.setFreeGuideVisible(!trainer.freeGuideVisible)"
      >
        {{ trainer.freeGuideVisible ? trainer.t('hide') : trainer.t('show') }}
      </button>
      <span v-else>{{ trainer.t('currentShortcut') }}</span>
    </div>

    <div v-if="trainer.mode === 'lesson' && currentKeymap" class="hint-card">
      <kbd>{{ currentKeymap.shortcut }}</kbd>
      <div>
        <strong>{{ trainer.localize(currentKeymap.label) }}</strong>
        <p>{{ trainer.localize(currentKeymap.description) }}</p>
      </div>
    </div>

    <div v-else-if="trainer.freeGuideVisible" class="free-guide">
      <div v-for="item in freeGuideItems" :key="item.shortcut" class="free-guide-row">
        <kbd>{{ item.shortcut }}</kbd>
        <span>{{ item.label }}</span>
      </div>
    </div>

    <div v-else class="hint-card quiet">
      <kbd>{{ trainer.t('show') }}</kbd>
      <div>
        <strong>{{ trainer.t('practiceGuide') }}</strong>
        <p>{{ trainer.t('freeHint') }}</p>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { codexKeymaps, isKeymapAvailable } from '../profiles/codex/keymaps'
import { useTrainerStore } from '../stores/trainer'
import { isWindowsPlatform } from '../utils/platform'

const trainer = useTrainerStore()

const currentKeymap = computed(() =>
  codexKeymaps.find((keymap) => keymap.id === trainer.currentLesson.targetKeymapId),
)

const freeGuideItems = computed(() => {
  const ids = [
    'line-start',
    'line-end',
    'delete-word-back',
    'kill-to-end',
    'kill-line',
    'history-prev',
    'history-next',
    'history-search',
  ]
  const shortcutItems = ids
    .filter((id) => isKeymapAvailable(id, isWindowsPlatform()))
    .map((id) => codexKeymaps.find((keymap) => keymap.id === id))
    .filter((keymap) => keymap !== undefined)
    .map((keymap) => ({
      shortcut: keymap.shortcut,
      label: trainer.localize(keymap.label),
    }))

  return [
    ...shortcutItems,
    {
      shortcut: 'Enter',
      label: trainer.t('enterHistoryHint'),
    },
  ]
})
</script>
