import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { TicketPricingParameters } from '../../types/lesson.types'
import { TicketPricingLesson } from './TicketPricingLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '根据班级数和每班人数计算总人数',
    '比较不同票价组合的总费用',
    '理解团体票不一定适合所有人',
  ],
  problem:
    '某小学四年级四个班共170名学生，由每班两位老师带领去植物园游玩。已知成人票每人每张60元，学生票每人每张40元。团体票(10人及以上)每人每张50元。请问他们买门票一共需要多少元？',
  explanationTitle: '怎样买票最省钱？',
  explanation:
    '四个班共有4 × 2 = 8位老师。学生票比团体票便宜，所以学生尽量买学生票；成人票比团体票贵，可以用团体票替代成人票。8位老师还不够10人，加入2名学生凑成10人买团体票，其余168名学生买学生票。费用是10 × 50 + 168 × 40 = 500 + 6720 = 7220元。若老师买成人票，费用为170 × 40 + 8 × 60 = 7280元，所以这个组合更省钱。答：一共需要7220元。',
  visualization: {
    id: 'botanical-garden-tickets-visual',
    type: 'ticket-pricing',
    parameters: {
      students: 170,
      teachers: 8,
      studentPrice: 40,
      adultPrice: 60,
      groupMinimum: 10,
      groupPrice: 50,
    },
  },
} satisfies Lesson<TicketPricingParameters>

export default defineLesson(lesson, TicketPricingLesson)
