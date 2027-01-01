import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { FractionParameters } from '@/engines/math-logic/fractions/fraction.types'
import { DEFAULT_FRACTION } from '@/features/fractions/data/fractions.data'
import { FractionView } from './FractionView'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '认识分子和分母',
    '理解把一个整体平均分成若干份',
    '用图形表示简单分数',
  ],
  explanationTitle: '分数表示什么？',
  explanation: '把一个整体平均分成几份，分母就是几；取其中的几份，分子就是几。',
  visualization: {
    id: 'fraction-introduction-visual',
    type: 'fraction',
    parameters: { ...DEFAULT_FRACTION },
  },
} satisfies Lesson<FractionParameters>

export default defineLesson(lesson, FractionView)
