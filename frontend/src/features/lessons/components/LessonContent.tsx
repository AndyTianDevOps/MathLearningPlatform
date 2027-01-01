import type { Lesson } from '../types/lesson.types'
import type { ComponentType } from 'react'

export function LessonContent({ lesson, Visualization }: { lesson: Lesson; Visualization: ComponentType }) {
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
      <Visualization />
      <section className="explanation">
        <span className="eyebrow">想一想</span>
        <h2>{lesson.explanationTitle}</h2>
        <p>{lesson.explanation}</p>
      </section>
    </>
  )
}
