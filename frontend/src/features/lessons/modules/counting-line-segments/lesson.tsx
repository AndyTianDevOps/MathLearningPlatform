import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { SegmentFigure } from '../../types/lesson.types'
import { SegmentCountingLesson } from './SegmentCountingLesson'
import { segmentFigures } from './segmentFigures'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '认识端点和交点可以组成线段',
    '分类数出长短不同的线段，避免重复',
    '用有序计数的方法计算图形中的线段总数',
  ],
  problem:
    '图一：三角形的底边上有两个点，分别与顶点相连，图中一共有多少条线段？图二：由五条直线相交组成的五角星中，一共有多少条线段？',
  explanationTitle: '怎样做到不重不漏？',
  explanation:
    '把同一直线上的每两个标记点作为线段的两个端点，按直线分类计数，较长线段也要算。三角形底边有6条，加上顶点连向底边4个点的4条，共10条。五角星有5条直线，每条直线上有4个标记点，可组成6条线段，共5 × 6 = 30条。交叉处转弯的折线不算一条线段。',
  visualization: {
    id: 'counting-line-segments-visual',
    type: 'segment-counting',
    parameters: { figures: segmentFigures },
  },
} satisfies Lesson<{ figures: SegmentFigure[] }>

export default defineLesson(lesson, SegmentCountingLesson)
