import type { Lesson } from '../types/lesson.types'

export function LessonHeader({ lesson }: { lesson: Lesson }) {
  return (
    <div className="page-heading lesson-heading">
      <span className="eyebrow">
        数与代数 · {['一', '二', '三', '四', '五', '六'][lesson.grade - 1]}年级
      </span>
      <h1>{lesson.title}</h1>
      <p>{lesson.description}</p>
    </div>
  )
}
