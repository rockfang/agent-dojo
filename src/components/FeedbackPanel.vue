<template>
  <section class="feedback-panel">
    <div class="log-list">
      <article v-for="entry in trainer.actionLog.slice(0, 3)" :key="entry.id" :class="['log-entry', entry.tone]">
        <strong>{{ entry.label }}</strong>
        <span>{{ entry.detail }}</span>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useTrainerStore } from '../stores/trainer'

const trainer = useTrainerStore()
</script>
