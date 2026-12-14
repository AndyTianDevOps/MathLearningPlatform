import type { VisualizationState } from '../visualization/core/VisualizationState'

export type AnimationSnapshot = VisualizationState

export interface AnimationOptions {
  stepDurationMs?: number
  respectReducedMotion?: boolean
}
