import type { VisualizationConfig } from '@/engines/visualization/core/VisualizationConfig'

export interface Lesson {
  id: string
  title: string
  grade: number
  subject: string
  description: string
  learningObjectives: string[]
  explanation: string
  visualization: VisualizationConfig<unknown>
}
