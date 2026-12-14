import { useEffect, useRef, useState } from 'react'
import { VisualizationController } from '../controllers/VisualizationController'
import type { VisualizationState } from '../core/VisualizationState'

export function useAnimationController(totalSteps: number) {
  const controller = useRef<VisualizationController | null>(null)
  const [state, setState] = useState<VisualizationState>({
    status: 'idle',
    currentStep: 0,
    totalSteps,
  })

  useEffect(() => {
    const instance = new VisualizationController(totalSteps)
    controller.current = instance
    const unsubscribe = instance.subscribe(() => setState(instance.getState()))
    return () => {
      unsubscribe()
      instance.dispose()
      controller.current = null
    }
  }, [totalSteps])

  return {
    state,
    play: () => controller.current?.play(),
    pause: () => controller.current?.pause(),
    reset: () => controller.current?.reset(),
    nextStep: () => controller.current?.nextStep(),
    previousStep: () => controller.current?.previousStep(),
  }
}
