import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { ReturnMeetingParameters } from '../../types/lesson.types'
import { ReturnMeetingLesson } from './ReturnMeetingLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '根据相遇点求出两人各自骑行的路程',
    '理解路程差、速度差与相遇时间的关系',
    '用相遇时间求出甲的骑行速度',
  ],
  problem:
    'A，B两城相距60千米，甲乙二人都骑自行车从A城同时出发，甲比乙每小时慢4千米，乙到B城立即折返，于距B城12千米处与甲相遇。请问甲的速度是多少？',
  explanationTitle: '怎样求甲的速度？',
  explanation:
    '相遇时甲乙骑行时间相同。甲从A到相遇点，骑了60 − 12 = 48千米；乙先骑到B，再折返12千米，共骑了60 + 12 = 72千米。乙比甲多骑了72 − 48 = 24千米。因为乙每小时比甲多骑4千米，所以相遇时间是24 ÷ 4 = 6小时。甲的速度是48 ÷ 6 = 8千米/小时。验算：乙的速度是72 ÷ 6 = 12千米/小时，正好比甲快4千米/小时。',
  visualization: {
    id: 'return-meeting-speed-visual',
    type: 'return-meeting',
    parameters: { cityDistance: 60, returnDistance: 12, speedDifference: 4 },
  },
} satisfies Lesson<ReturnMeetingParameters>

export default defineLesson(lesson, ReturnMeetingLesson)
