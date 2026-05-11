<template>
  <div :class="['composer-wrap', { pass: trainer.lessonLocked }]">
    <div class="terminal-bar">
      <span>codex</span>
      <div class="terminal-actions">
        <button type="button" @click="trainer.resetLesson()">
          {{ trainer.t('resetLesson') }}
        </button>
        <button type="button" @click="trainer.nextExample()">
          {{ trainer.t('nextExample') }}
        </button>
        <span v-if="trainer.interrupted" class="warn">{{ trainer.t('terminalInterrupt') }}</span>
        <span v-else-if="trainer.lessonLocked" class="ok">{{ trainer.t('terminalPass') }}</span>
        <span v-else>{{ trainer.mode === 'lesson' ? trainer.t('drill') : trainer.t('zen') }}</span>
      </div>
    </div>

    <div class="composer">
      <span class="prompt-mark">›</span>
      <textarea
        ref="textarea"
        :value="trainer.value"
        spellcheck="false"
        rows="5"
        aria-label="Prompt composer"
        :readonly="trainer.lessonLocked"
        @input="onInput"
        @click="syncCursor"
        @keyup="syncCursor"
        @keydown="onKeydown"
      />
    </div>

    <div v-if="trainer.historySearchOpen" class="history-search">
      <div class="search-line">
        <span>{{ trainer.t('reverseISearch') }}</span>
        <input
          ref="searchInput"
          :value="trainer.historySearchQuery"
          type="text"
          aria-label="History search"
          @input="onSearchInput"
          @keydown.esc="trainer.closeHistorySearch()"
        />
      </div>
      <button
        v-for="item in trainer.filteredHistory"
        :key="item"
        type="button"
        @click="trainer.chooseHistoryItem(item)"
      >
        {{ item }}
      </button>
      <p v-if="trainer.filteredHistory.length === 0">{{ trainer.t('noMatchingPrompts') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { useTrainerStore } from '../stores/trainer'
import { getKeyAction } from '../utils/keymapEngine'

const trainer = useTrainerStore()
const textarea = ref<HTMLTextAreaElement | null>(null)
const searchInput = ref<HTMLInputElement | null>(null)

watch(
  () => [trainer.value, trainer.cursor] as const,
  async () => {
    await placeCaret()
  },
)

watch(
  () => [trainer.lessonIndex, trainer.mode, trainer.lessonLocked, trainer.locale] as const,
  async () => {
    await placeCaret()
  },
)

watch(
  () => trainer.historySearchOpen,
  async (open) => {
    if (!open) return
    await nextTick()
    searchInput.value?.focus()
  },
)

onMounted(async () => {
  await placeCaret()
})

async function placeCaret() {
  await nextTick()
  if (!textarea.value || trainer.historySearchOpen) return
  textarea.value.focus()
  textarea.value.setSelectionRange(trainer.cursor, trainer.cursor)
}

function onInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  trainer.setValue(target.value, target.selectionStart)
}

function syncCursor(event: Event) {
  const target = event.target as HTMLTextAreaElement
  trainer.setCursor(target.selectionStart)
}

function onKeydown(event: KeyboardEvent) {
  const action = getKeyAction(event)
  if (!action) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      trainer.submitPrompt()
    }
    return
  }

  event.preventDefault()
  trainer.setCursor((event.target as HTMLTextAreaElement).selectionStart)
  trainer.applyAction(action)
}

function onSearchInput(event: Event) {
  trainer.updateHistorySearchQuery((event.target as HTMLInputElement).value)
}
</script>
