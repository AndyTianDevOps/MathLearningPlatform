export type VisualizationStatus = 'idle' | 'playing' | 'paused' | 'completed'

export interface VisualizationState {
  status: VisualizationStatus
  currentStep: number
  totalSteps: number
}

export interface VisualizationControllerContract {
  play(): void
  pause(): void
  reset(): void
  nextStep(): void
  previousStep(): void
  dispose(): void
  getState(): VisualizationState
  subscribe(listener: () => void): () => void
}
