import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import { AngleSumLesson } from './AngleSumLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '有序找出由五条射线组成的所有角',
    '利用角之间的等量关系化简角度和',
    '根据角度总和求出整个锐角',
  ],
  problem:
    '有一个锐角AOB，这个锐角AOB被分成了四个更小的锐角，自下而上分别记作∠1、∠2、∠3、∠4。已知∠2 + ∠3 = ∠1 + ∠4，并且AOB中所有的锐角和为180°。请问∠AOB的度数是多少？',
  explanationTitle: '怎样计算所有角的和？',
  explanation:
    '五条射线两两组成10个角，因为∠AOB是锐角，这些角都是锐角，包括∠AOB本身。把连续的∠2与∠3之和记作中间角，题目告诉我们它等于两边的∠1与∠4之和，所以中间角是∠AOB的一半。4个单独的小角之和为∠AOB；3个相邻两角组成的角之和为∠AOB加中间角；2个相邻三角组成的角之和也为∠AOB加中间角；再加上∠AOB本身。所有角之和是4个∠AOB加2个中间角，也就是5个∠AOB。因此∠AOB = 180° ÷ 5 = 36°。',
  visualization: {
    id: 'acute-angle-sum-visual',
    type: 'angle-sum-puzzle',
    parameters: {},
  },
} satisfies Lesson<Record<string, never>>

export default defineLesson(lesson, AngleSumLesson)
