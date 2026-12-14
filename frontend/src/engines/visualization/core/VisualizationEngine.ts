import type { VisualizationConfig } from './VisualizationConfig'
import type {
  VisualizationControllerContract,
  VisualizationState,
} from './VisualizationState'

export interface VisualizationEngine<TParameters> {
  readonly config: VisualizationConfig<TParameters>
  readonly controller: VisualizationControllerContract
  getState(): VisualizationState
}
