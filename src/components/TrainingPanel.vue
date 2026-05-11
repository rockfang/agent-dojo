<template>
  <section :class="['training-panel', { zen: trainer.mode === 'free' }]">
    <div class="flow-strip">
      <span v-if="trainer.mode === 'lesson'">{{ trainer.t('drill') }} {{ trainer.lessonIndex + 1 }}/{{ trainer.lessons.length }}</span>
      <span v-else>{{ trainer.t('zenTerminal') }}</span>
      <span v-if="trainer.bestCombo > 1">{{ trainer.t('bestFlow') }} x{{ trainer.bestCombo }}</span>
      <span v-else>{{ trainer.progress.completed }} {{ trainer.t('cleared') }}</span>
    </div>

    <div v-if="trainer.mode === 'lesson'" class="lesson-controls">
      <button type="button" @click="trainer.previousLesson()">{{ trainer.t('previousLesson') }}</button>
      <button type="button" @click="trainer.nextLesson()">{{ trainer.t('nextNow') }}</button>
    </div>

    <div v-if="trainer.mode === 'lesson'" class="drill-card">
      <div class="drill-index">{{ String(trainer.lessonIndex + 1).padStart(2, '0') }}</div>
      <div>
        <p class="eyebrow">{{ trainer.t('target') }}</p>
        <h2>{{ trainer.localize(trainer.currentLesson.title) }}</h2>
        <p>{{ trainer.localize(trainer.currentExercise.prompt) }}</p>
      </div>
      <div
        v-if="trainer.flowFeedback.tone !== 'idle' || trainer.advanceCountdown !== null"
        :class="['flow-feedback', trainer.flowFeedback.tone]"
      >
        <strong>{{ trainer.flowFeedback.label }}</strong>
        <span>{{ trainer.flowFeedback.detail }}</span>
        <button v-if="trainer.advanceCountdown !== null" type="button" @click="trainer.nextLesson()">
          {{ trainer.t('nextNow') }} ({{ trainer.advanceCountdown }}{{ trainer.t('secondsUnit') }})
        </button>
      </div>
    </div>

    <div v-else class="zen-card">
      <p class="eyebrow">{{ trainer.t('noScore') }}</p>
      <h2>{{ trainer.t('keepPromptMoving') }}</h2>
      <p>{{ trainer.t('freeHint') }}</p>
    </div>

    <ComposerInput />

    <div class="flow-footer">
      <div class="lesson-dots" aria-label="Lesson progress">
        <button
          v-for="(lesson, index) in trainer.lessons"
          :key="lesson.id"
          :class="{ active: index === trainer.lessonIndex }"
          type="button"
          :title="trainer.localize(lesson.title)"
          @click="trainer.selectLesson(index)"
        />
      </div>
      <FeedbackPanel />
    </div>
  </section>
</template>

<script setup lang="ts">
import ComposerInput from './ComposerInput.vue'
import FeedbackPanel from './FeedbackPanel.vue'
import { useTrainerStore } from '../stores/trainer'

const trainer = useTrainerStore()
</script>
