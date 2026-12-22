import type { Lesson } from '../types/lesson.types'
import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { FractionLesson } from '@/features/fractions/components/FractionLesson'
import { CircularMeetingLesson } from './CircularMeetingLesson'
import { TwoCitiesMeetingLesson } from './TwoCitiesMeetingLesson'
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
  'circular-meeting': () => <CircularMeetingLesson />,
  'two-cities-meeting': () => <TwoCitiesMeetingLesson />,
}

const explanationTitles: Record<string, string> = {
  fraction: '分数表示什么？',
  'circular-meeting': '怎样求环形路的长度？',
  'two-cities-meeting': '东西两城相距多少千米？',
}

export function LessonContent({ lesson }: { lesson: Lesson }) {
  const render = visualizationComponents[lesson.visualization.type]
  const isCircularMeeting = lesson.visualization.type === 'circular-meeting'
  const isTwoCitiesMeeting = lesson.visualization.type === 'two-cities-meeting'
  return (
    <>
      {(isCircularMeeting || isTwoCitiesMeeting) && (
        <section className="problem-statement" aria-label="题目内容">
          <span className="eyebrow">题目</span>
          {isCircularMeeting ? (
            <p>母女二人在一条环形路上散步，她们同时从同一地点出发，相背而行，14分钟后相遇。已知母亲每分钟走63米，女儿每分钟走49米。求这条环形路的长度？</p>
          ) : (
            <p>
              甲和乙两辆汽车同时从东、西两城相向开出。甲车每小时行驶56
              km，乙车每小时行驶48 km。两车在离中点16 km处相遇。请问东西两城相距多少千米？
            </p>
          )}
        </section>
      )}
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
        <h2>{explanationTitles[lesson.visualization.type] ?? '想一想'}</h2>
        <p>{lesson.explanation}</p>
      </section>
    </>
  )
}
