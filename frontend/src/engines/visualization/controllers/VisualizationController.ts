import { AnimationEngine } from '../../animation/AnimationEngine'
import type { AnimationOptions } from '../../animation/AnimationTypes'

export class VisualizationController extends AnimationEngine {
  constructor(totalSteps: number, options?: AnimationOptions) {
    super(totalSteps, options)
  }
}
