<template>
  <div class="cheatsheet-backdrop" role="presentation" @click.self="$emit('close')">
    <section class="cheatsheet-modal" role="dialog" aria-modal="true" :aria-label="trainer.t('allShortcuts')">
      <header>
        <div>
          <p class="eyebrow">Agent Dojo</p>
          <h2>{{ trainer.t('allShortcuts') }}</h2>
        </div>
        <button type="button" @click="$emit('close')">{{ trainer.t('close') }}</button>
      </header>

      <div class="cheatsheet-grid">
        <section v-for="group in groupedKeymaps" :key="group.category">
          <h3>{{ group.label }}</h3>
          <div v-for="keymap in group.items" :key="keymap.id" class="cheatsheet-row">
            <kbd>{{ keymap.shortcut }}</kbd>
            <span>{{ trainer.localize(keymap.label) }}</span>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { MessageKey } from '../i18n/messages'
import { codexKeymaps, isKeymapAvailable, type KeymapCategory } from '../profiles/codex/keymaps'
import { useTrainerStore } from '../stores/trainer'
import { isWindowsPlatform } from '../utils/platform'

defineEmits<{
  close: []
}>()

const trainer = useTrainerStore()

const categoryLabels: Record<KeymapCategory, MessageKey> = {
  movement: 'categoryMovement',
  editing: 'categoryEditing',
  history: 'categoryHistory',
  session: 'categorySession',
}

const groupedKeymaps = computed(() =>
  (Object.keys(categoryLabels) as KeymapCategory[]).map((category) => ({
    category,
    label: trainer.t(categoryLabels[category]),
    items: codexKeymaps.filter((keymap) => keymap.category === category && isKeymapAvailable(keymap.id, isWindowsPlatform())),
  })),
)
</script>
