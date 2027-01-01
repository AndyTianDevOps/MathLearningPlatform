import type { Lesson } from '../types/lesson.types'
import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { FractionLesson } from '@/features/fractions/components/FractionLesson'
import { CircularMeetingLesson } from './CircularMeetingLesson'
import { TwoCitiesMeetingLesson } from './TwoCitiesMeetingLesson'
import { ReturnMeetingLesson } from './ReturnMeetingLesson'
import { QuizScoresLesson } from './QuizScoresLesson'
import { TicketPricingLesson } from './TicketPricingLesson'
import { MissingParenthesesLesson } from './MissingParenthesesLesson'
import { AngleSumLesson } from './AngleSumLesson'
import { RectanglePerimeterLesson } from './RectanglePerimeterLesson'
import { MoleHolesLesson } from './MoleHolesLesson'
import { SegmentCountingLesson } from './SegmentCountingLesson'
import { DeductionGridLesson } from './DeductionGridLesson'
import { visualizationRegistry } from '@/engines/visualization/core/VisualizationRegistry'

function isFractionParameters(value: unknown): value is FractionParameters {
  if (typeof value !== 'object' || value === null) return false
  return (
    'numerator' in value && typeof value.numerator === 'number' &&
    'denominator' in value && typeof value.denominator === 'number' &&
    'shape' in value && (value.shape === 'circle' || value.shape === 'rectangle') &&
    'showLabels' in value && typeof value.showLabels === 'boolean' &&
    'interactive' in value && typeof value.interactive === 'boolean'
  )
}

function renderVisualization(visualization: Lesson['visualization']) {
  if (!visualizationRegistry.get(visualization.type)) {
    return <p role="alert">暂不支持这种可视化。</p>
  }
  switch (visualization.type) {
    case 'fraction':
      return isFractionParameters(visualization.parameters)
        ? <FractionLesson key={visualization.id} initialParameters={visualization.parameters} />
        : <p role="alert">分数配置无效。</p>
    case 'circular-meeting':
      return <CircularMeetingLesson key={visualization.id} parameters={visualization.parameters} />
    case 'two-cities-meeting':
      return <TwoCitiesMeetingLesson key={visualization.id} parameters={visualization.parameters} />
    case 'return-meeting':
      return <ReturnMeetingLesson key={visualization.id} parameters={visualization.parameters} />
    case 'quiz-scores':
      return <QuizScoresLesson key={visualization.id} parameters={visualization.parameters} />
    case 'ticket-pricing':
      return <TicketPricingLesson key={visualization.id} parameters={visualization.parameters} />
    case 'missing-parentheses':
      return <MissingParenthesesLesson key={visualization.id} />
    case 'angle-sum-puzzle':
      return <AngleSumLesson key={visualization.id} />
    case 'rectangle-perimeter':
      return <RectanglePerimeterLesson key={visualization.id} />
    case 'mole-holes':
      return <MoleHolesLesson key={visualization.id} />
    case 'segment-counting':
      return <SegmentCountingLesson key={visualization.id} parameters={visualization.parameters} />
    case 'deduction-grid':
      return <DeductionGridLesson key={visualization.id} parameters={visualization.parameters} />
    default:
      return <p role="alert">暂不支持这种可视化。</p>
  }
}

export function LessonContent({ lesson }: { lesson: Lesson }) {
  return (
    <>
      {lesson.problem && (
        <section className="problem-statement" aria-label="题目内容">
          <span className="eyebrow">题目</span>
          <p>{lesson.problem}</p>
        </section>
      )}
      <div className="objective-row">
        <strong>学习目标</strong>
        {lesson.learningObjectives.map((objective) => (
          <span key={objective}>✓ {objective}</span>
        ))}
      </div>
      {renderVisualization(lesson.visualization)}
      <section className="explanation">
        <span className="eyebrow">想一想</span>
        <h2>{lesson.explanationTitle}</h2>
        <p>{lesson.explanation}</p>
      </section>
    </>
  )
}
