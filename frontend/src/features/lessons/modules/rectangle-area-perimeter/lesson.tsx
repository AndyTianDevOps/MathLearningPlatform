import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import { RectanglePerimeterLesson } from './RectanglePerimeterLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '用分割图理解长方形增加的面积',
    '根据面积求原长方形的长与宽之和',
    '利用长与宽的和求周长',
  ],
  problem:
    '有一个长方形，它的长和宽各增加7厘米，这个长方形的面积增加了161平方厘米。请问原来这个长方形的周长是多少？',
  explanationTitle: '怎样从增加的面积求周长？',
  explanation:
    '增加的面积由两个长条和一个边长为7厘米的小正方形组成。小正方形的面积是7 × 7 = 49平方厘米，两个长条的面积之和是161 − 49 = 112平方厘米。两个长条的一条边都是7厘米，另一条边分别是原长方形的长和宽，因此长与宽之和是112 ÷ 7 = 16厘米。原长方形的周长是16 × 2 = 32厘米。虽然无法分别确定原来的长和宽，但可以确定它们的和与周长。',
  visualization: {
    id: 'rectangle-area-perimeter-visual',
    type: 'rectangle-perimeter',
    parameters: {},
  },
} satisfies Lesson<Record<string, never>>

export default defineLesson(lesson, RectanglePerimeterLesson)
