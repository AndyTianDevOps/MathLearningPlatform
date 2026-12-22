import type { Lesson } from '../types/lesson.types'
import { subjects } from '@/features/curriculum/data/subjects'

export function LessonHeader({ lesson }: { lesson: Lesson }) {
  return (
    <div className="page-heading lesson-heading">
      <span className="eyebrow">
        {subjects.find((subject) => subject.id === lesson.subject)?.title ?? lesson.subject} · {['一', '二', '三', '四', '五', '六'][lesson.grade - 1]}年级
      </span>
      <h1>{lesson.title}</h1>
      <p>{lesson.description}</p>
    </div>
  )
}
