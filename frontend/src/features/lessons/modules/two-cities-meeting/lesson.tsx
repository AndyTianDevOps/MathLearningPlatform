import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { TwoCitiesMeetingParameters } from '../../types/lesson.types'
import { TwoCitiesMeetingLesson } from './TwoCitiesMeetingLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '根据中点偏移求出两车行驶的路程差',
    '用路程差和速度差求相遇时间',
    '根据两车行驶的总路程求两城距离',
  ],
  problem:
    '甲和乙两辆汽车同时从东、西两城相向开出。甲车每小时行驶56 km，乙车每小时行驶48 km。两车在离中点16 km处相遇。请问东西两城相距多少千米？',
  explanationTitle: '东西两城相距多少千米？',
  explanation:
    '相遇点离中点16千米，说明甲车比乙车多行驶了16 × 2 = 32千米。两车速度相差56 − 48 = 8千米/小时，所以相遇时间是32 ÷ 8 = 4小时。两车每小时共行驶56 + 48 = 104千米，4小时共行驶104 × 4 = 416千米，因此东西两城相距416千米。',
  visualization: {
    id: 'two-cities-meeting-visual',
    type: 'two-cities-meeting',
    parameters: { jiaSpeed: 56, yiSpeed: 48, midpointOffset: 16 },
  },
} satisfies Lesson<TwoCitiesMeetingParameters>

export default defineLesson(lesson, TwoCitiesMeetingLesson)
