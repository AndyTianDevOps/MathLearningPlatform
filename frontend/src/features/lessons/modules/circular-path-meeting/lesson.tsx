import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { CircularMeetingParameters } from '../../types/lesson.types'
import { CircularMeetingLesson } from './CircularMeetingLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '理解相背而行时两人的路程合起来是一圈',
    '用速度和乘相遇时间求环形路全长',
    '通过图形观察两人相遇的位置',
  ],
  problem:
    '母女二人在一条环形路上散步，她们同时从同一地点出发，相背而行，14分钟后相遇。已知母亲每分钟走63米，女儿每分钟走49米。求这条环形路的长度？',
  explanationTitle: '怎样求环形路的长度？',
  explanation:
    '母女从同一地点相背而行，第一次相遇时，母亲和女儿走过的路程合起来正好是环形路一周。每分钟两人一共走 63 + 49 = 112 米，14 分钟共走 112 × 14 = 1568 米，所以环形路长 1568 米。',
  visualization: {
    id: 'circular-path-meeting-visual',
    type: 'circular-meeting',
    parameters: {
      firstName: '母亲',
      firstMarker: '妈',
      firstSpeed: 63,
      secondName: '女儿',
      secondMarker: '女',
      secondSpeed: 49,
      meetingMinutes: 14,
    },
  },
} satisfies Lesson<CircularMeetingParameters>

export default defineLesson(lesson, CircularMeetingLesson)
