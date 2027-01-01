import type { LessonSummary } from '../../types/lesson.types'

export const metadata = {
  id: 'quiz-scores',
  title: '竞赛成绩与错题数',
  grade: 4,
  subject: 'statistics',
  description: '根据竞赛成绩计算错题数，并用柱状图比较。',
} satisfies LessonSummary
