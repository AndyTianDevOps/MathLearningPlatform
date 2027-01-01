import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import { MissingParenthesesLesson } from './MissingParenthesesLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '理解括号对运算顺序的影响',
    '用线段图比较正确和错误的结果',
    '根据差求出未知数并验算',
  ],
  problem:
    '小明在计算（▲ + 25）× 4的时候，写成了▲ + 25 × 4，导致算出来的结果比原来小了270。请问▲是多少？原来的结果是多少？',
  explanationTitle: '为什么少了3个▲？',
  explanation:
    '正确计算时，▲和25都要乘4，得到4个▲和4个25；错误计算时，只有25乘了4，得到1个▲和4个25。两种结果都有4个25，所以相差3个▲。3个▲是270，▲ = 270 ÷ 3 = 90。原来的结果是（90 + 25）× 4 = 460。验算：错误结果为90 + 25 × 4 = 190，460 − 190 = 270。',
  visualization: {
    id: 'missing-parentheses-visual',
    type: 'missing-parentheses',
    parameters: {},
  },
} satisfies Lesson<Record<string, never>>

export default defineLesson(lesson, MissingParenthesesLesson)
