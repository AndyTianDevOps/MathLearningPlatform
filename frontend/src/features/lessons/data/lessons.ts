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
  {
    id: 'circular-path-meeting',
    title: '环形路上的相遇问题',
    grade: 4,
    subject: 'numbers',
    description: '用环形路线图，理解相背而行时的相遇问题。',
    learningObjectives: [
      '理解相背而行时两人的路程合起来是一圈',
      '用速度和乘相遇时间求环形路全长',
      '通过图形观察两人相遇的位置',
    ],
    explanation:
      '母女从同一地点相背而行，第一次相遇时，母亲和女儿走过的路程合起来正好是环形路一周。每分钟两人一共走 63 + 49 = 112 米，14 分钟共走 112 × 14 = 1568 米，所以环形路长 1568 米。',
    visualization: {
      id: 'circular-path-meeting-visual',
      type: 'circular-meeting',
      parameters: {},
    },
  },
  {
    id: 'two-cities-meeting',
    title: '两城之间的相遇问题',
    grade: 4,
    subject: 'numbers',
    description: '通过两车相向行驶动画，求出东西两城之间的距离。',
    learningObjectives: [
      '根据中点偏移求出两车行驶的路程差',
      '用路程差和速度差求相遇时间',
      '根据两车行驶的总路程求两城距离',
    ],
    explanation:
      '相遇点离中点16千米，说明甲车比乙车多行驶了16 × 2 = 32千米。两车速度相差56 − 48 = 8千米/小时，所以相遇时间是32 ÷ 8 = 4小时。两车每小时共行驶56 + 48 = 104千米，4小时共行驶104 × 4 = 416千米，因此东西两城相距416千米。',
    visualization: {
      id: 'two-cities-meeting-visual',
      type: 'two-cities-meeting',
      parameters: {},
    },
  },
]
