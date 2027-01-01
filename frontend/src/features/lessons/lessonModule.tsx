import type { ComponentType } from 'react'
import type { Lesson, LessonSummary } from './types/lesson.types'

export interface LessonModule {
  lesson: Lesson
  Visualization: ComponentType
}

export interface LessonCatalogEntry extends LessonSummary {
  load: () => Promise<{ default: LessonModule }>
}

export function defineLesson<TParameters>(
  lesson: Lesson<TParameters>,
  View: ComponentType<{ parameters: NoInfer<TParameters> }>,
): LessonModule {
  function Visualization() {
    return <View key={lesson.visualization.id} parameters={lesson.visualization.parameters} />
  }
  return { lesson, Visualization }
}
