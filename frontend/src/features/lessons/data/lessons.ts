import type { Lesson } from '../types/lesson.types'
import { DEFAULT_FRACTION } from '@/features/fractions/data/fractions.data'

export const lessons: Lesson[] = [
  {
    id: 'fraction-introduction',
    title: '认识分数',
    grade: 3,
    subject: 'numbers',
    description: '把一个整体平均分一分，看看分数是怎样表示的。',
    learningObjectives: [
      '认识分子和分母',
      '理解把一个整体平均分成若干份',
      '用图形表示简单分数',
    ],
    explanation:
      '把一个整体平均分成几份，分母就是几；取其中的几份，分子就是几。',
    visualization: {
      id: 'fraction-introduction-visual',
      type: 'fraction',
      parameters: { ...DEFAULT_FRACTION },
    },
  },
]
