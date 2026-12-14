import type { AnimationOptions } from './AnimationTypes'
import type {
  VisualizationState,
  VisualizationStatus,
} from '../visualization/core/VisualizationState'

export class AnimationEngine {
  private state: VisualizationState
  private readonly listeners = new Set<() => void>()
  private timer: ReturnType<typeof setTimeout> | undefined
  private disposed = false
  private readonly stepDurationMs: number
  private readonly respectReducedMotion: boolean

  constructor(totalSteps: number, options: AnimationOptions = {}) {
    if (!Number.isSafeInteger(totalSteps) || totalSteps < 0) {
      throw new RangeError('总步骤数必须是非负整数。')
    }
    this.stepDurationMs = options.stepDurationMs ?? 900
    this.respectReducedMotion = options.respectReducedMotion ?? true
    this.state = { status: 'idle', currentStep: 0, totalSteps }
  }

  getState = (): VisualizationState => this.state

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  play = (): void => {
    if (this.disposed || this.state.currentStep >= this.state.totalSteps) return
    this.update('playing', this.state.currentStep)
    if (this.prefersReducedMotion()) {
      this.update('completed', this.state.totalSteps)
      return
    }
    this.scheduleNextStep()
  }

  pause = (): void => {
    if (this.disposed || this.state.status !== 'playing') return
    this.clearTimer()
    this.update('paused', this.state.currentStep)
  }

  reset = (): void => {
    if (this.disposed) return
    this.clearTimer()
    this.update('idle', 0)
  }

  nextStep = (): void => {
    if (this.disposed) return
    this.clearTimer()
    const next = Math.min(this.state.currentStep + 1, this.state.totalSteps)
    this.update(next === this.state.totalSteps ? 'completed' : 'paused', next)
  }

  previousStep = (): void => {
    if (this.disposed) return
    this.clearTimer()
    const previous = Math.max(this.state.currentStep - 1, 0)
    this.update(previous === 0 ? 'idle' : 'paused', previous)
  }

  dispose = (): void => {
    this.clearTimer()
    this.disposed = true
    this.listeners.clear()
  }

  private scheduleNextStep(): void {
    this.clearTimer()
    this.timer = setTimeout(() => {
      const next = this.state.currentStep + 1
      if (next >= this.state.totalSteps) {
        this.update('completed', this.state.totalSteps)
      } else {
        this.update('playing', next)
        this.scheduleNextStep()
      }
    }, this.stepDurationMs)
  }

  private clearTimer(): void {
    if (this.timer !== undefined) clearTimeout(this.timer)
    this.timer = undefined
  }

  private prefersReducedMotion(): boolean {
    return (
      this.respectReducedMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }

  private update(status: VisualizationStatus, currentStep: number): void {
    this.state = { ...this.state, status, currentStep }
    this.listeners.forEach((listener) => listener())
  }
}
