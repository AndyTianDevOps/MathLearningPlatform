export interface AnimationStep<T> {
  id: string
  value: T
}

export class AnimationTimeline<T> {
  private readonly steps: readonly AnimationStep<T>[]

  constructor(steps: readonly AnimationStep<T>[]) {
    this.steps = steps
  }

  get length(): number {
    return this.steps.length
  }

  getStep(index: number): AnimationStep<T> | undefined {
    return this.steps[index]
  }
}
