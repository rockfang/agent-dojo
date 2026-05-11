import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useTrainerStore } from './trainer'

describe('trainer examples', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('resets the current lesson example without rotating it', () => {
    const trainer = useTrainerStore()
    const first = trainer.value

    trainer.setValue('edited prompt', 6)
    trainer.resetLesson()

    expect(trainer.value).toBe(first)
  })

  it('rotates lesson examples only through nextExample', () => {
    const trainer = useTrainerStore()
    const first = trainer.value

    trainer.nextExample()

    expect(trainer.value).not.toBe(first)
  })

  it('resets free practice without rotating and rotates with nextExample', () => {
    const trainer = useTrainerStore()
    trainer.setMode('free')
    const first = trainer.value

    trainer.setValue('edited free prompt', 6)
    trainer.resetLesson()
    expect(trainer.value).toBe(first)

    trainer.nextExample()
    expect(trainer.value).not.toBe(first)
  })
})
