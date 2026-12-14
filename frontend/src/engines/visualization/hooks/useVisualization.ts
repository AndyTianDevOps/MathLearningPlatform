import { useAnimationController } from './useAnimationController'

export function useVisualization(totalSteps: number) {
  return useAnimationController(totalSteps)
}
