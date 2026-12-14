import type { Lesson } from '../types/lesson.types'
import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { FractionLesson } from '@/features/fractions/components/FractionLesson'
import { visualizationRegistry } from '@/engines/visualization/core/VisualizationRegistry'

function isFractionParameters(value: unknown): value is FractionParameters {
  if (typeof value !== 'object' || value === null) return false
  const object = value as Record<string, unknown>
  return (
    typeof object.numerator === 'number' &&
    typeof object.denominator === 'number' &&
    (object.shape === 'circle' || object.shape === 'rectangle') &&
    typeof object.showLabels === 'boolean' &&
    typeof object.interactive === 'boolean'
  )
}

const visualizationComponents: Record<
  string,
  (parameters: unknown) => React.ReactNode
> = {
  fraction: (parameters) =>
    isFractionParameters(parameters) ? (
      <FractionLesson initialParameters={parameters} />
    ) : (
      <p role="alert">分数配置无效。</p>
    ),
}

export function LessonContent({ lesson }: { lesson: Lesson }) {
  const render = visualizationComponents[lesson.visualization.type]
  return (
    <>
      <div className="objective-row">
        <strong>学习目标</strong>
        {lesson.learningObjectives.map((objective) => (
          <span key={objective}>✓ {objective}</span>
        ))}
      </div>
      {visualizationRegistry.get(lesson.visualization.type) && render ? (
        render(lesson.visualization.parameters)
      ) : (
        <p role="alert">暂不支持这种可视化。</p>
      )}
      <section className="explanation">
        <span className="eyebrow">想一想</span>
        <h2>分数表示什么？</h2>
        <p>{lesson.explanation}</p>
      </section>
    </>
  )
}
