<template>
  <main class="trainer-shell" :data-theme="trainer.theme">
    <header class="topbar">
      <div>
        <p class="eyebrow">Agent Dojo</p>
        <h1>{{ trainer.t('appTitle') }}</h1>
      </div>
      <div class="topbar-controls">
        <div class="mode-switch" :aria-label="trainer.t('practiceMode')">
          <button :class="{ active: trainer.mode === 'lesson' }" @click="trainer.setMode('lesson')">
            {{ trainer.t('drill') }}
          </button>
          <button :class="{ active: trainer.mode === 'free' }" @click="trainer.setMode('free')">
            {{ trainer.t('zen') }}
          </button>
        </div>
        <div class="topbar-actions">
          <button class="cheatsheet-button" type="button" @click="cheatsheetOpen = true">
            {{ trainer.t('keymap') }}
          </button>
          <button class="theme-toggle" type="button" @click="trainer.toggleTheme()">
            {{ trainer.theme === 'dark' ? trainer.t('themeLight') : trainer.t('themeDark') }}
          </button>
          <button class="locale-toggle" type="button" @click="trainer.toggleLocale()">
            {{ trainer.locale === 'en' ? '中' : 'EN' }}
          </button>
        </div>
      </div>
    </header>

    <section class="workspace">
      <TrainingPanel />
      <KeymapPanel />
    </section>

    <CheatsheetOverlay v-if="cheatsheetOpen" @close="cheatsheetOpen = false" />
  </main>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import CheatsheetOverlay from '../components/CheatsheetOverlay.vue'
import KeymapPanel from '../components/KeymapPanel.vue'
import TrainingPanel from '../components/TrainingPanel.vue'
import { useTrainerStore } from '../stores/trainer'

const trainer = useTrainerStore()
const cheatsheetOpen = ref(false)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    cheatsheetOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>
