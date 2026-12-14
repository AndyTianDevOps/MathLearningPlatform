import { afterEach, describe, expect, it, vi } from 'vitest'
import { AnimationEngine } from '@/engines/animation/AnimationEngine'
import { AnimationTimeline } from '@/engines/animation/AnimationTimeline'
import { DragInteraction } from '@/engines/visualization/interactions/DragInteraction'
import { VisualizationRegistry } from '@/engines/visualization/core/VisualizationRegistry'

afterEach(() => vi.useRealTimers())

describe('visualization engine', () => {
  it('plays, pauses, steps, resets, and disposes without retaining timers', () => {
    vi.useFakeTimers()
    const engine = new AnimationEngine(3, {
      stepDurationMs: 100,
      respectReducedMotion: false,
    })
    const listener = vi.fn()
    const unsubscribe = engine.subscribe(listener)
    engine.play()
    vi.advanceTimersByTime(100)
    expect(engine.getState()).toMatchObject({
      status: 'playing',
      currentStep: 1,
    })
    engine.pause()
    vi.advanceTimersByTime(200)
    expect(engine.getState()).toMatchObject({
      status: 'paused',
      currentStep: 1,
    })
    engine.nextStep()
    engine.previousStep()
    expect(engine.getState().currentStep).toBe(1)
    engine.reset()
    expect(engine.getState()).toMatchObject({ status: 'idle', currentStep: 0 })
    expect(listener).toHaveBeenCalled()
    unsubscribe()
    engine.play()
    engine.dispose()
    expect(vi.getTimerCount()).toBe(0)
  })
  it('supports independent registrations and timelines', () => {
    const registry = new VisualizationRegistry()
    registry.register({
      type: 'number-line',
      displayName: '数轴',
      supportedRenderer: 'svg',
    })
    expect(registry.get('number-line')?.displayName).toBe('数轴')
    expect(registry.getAll()).toHaveLength(1)
    const timeline = new AnimationTimeline([{ id: 'first', value: 1 }])
    expect(timeline.length).toBe(1)
    expect(timeline.getStep(0)?.value).toBe(1)
  })
  it('tracks one pointer and handles cancellation', () => {
    const drag = new DragInteraction()
    const first = { x: 1, y: 2, pointerId: 1 }
    const second = { x: 2, y: 3, pointerId: 2 }
    expect(drag.start(first)).toBe(true)
    expect(drag.start(second)).toBe(false)
    expect(drag.move(first)).toBe(true)
    expect(drag.cancel(first)).toBe(true)
    expect(drag.move(first)).toBe(false)
    expect(drag.start(second)).toBe(true)
    expect(drag.end(second)).toBe(true)
  })
})
