import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import { MoleHolesLesson } from './MoleHolesLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '理解两个洞口之间的往返按一条线路计数',
    '用有序连线的方法避免重复计数',
    '根据线路总数推算并验证洞口数',
  ],
  problem:
    '有一排洞口，一只鼹鼠任选一个洞口进入，再从其他洞口中任意选一个钻出来。已知一共有28条线路，请问一共有多少个洞口？本题约定：连接同一对洞口时，不区分进出方向，往返算同一条线路。',
  explanationTitle: '怎样避免把线路数重复？',
  explanation:
    '假设有8个洞口，按从左到右的顺序，只数每个洞口与它右边洞口之间的连线，依次是7、6、5、4、3、2、1条，共7 + 6 + 5 + 4 + 3 + 2 + 1 = 28条。也可以计算8 × 7 ÷ 2 = 28条：每个洞口连接另外7个洞口，但每条线路被两端各数一次，因此要除以2。7个洞口有21条，9个洞口有36条，而洞口越多线路越多，所以共有8个洞口。注意：若区分入口和出口，反向算不同线路，则应计算洞口数乘以比它少1的数；28介于5 × 4 = 20和6 × 5 = 30之间，因此没有整数解。',
  visualization: {
    id: 'mole-hole-routes-visual',
    type: 'mole-holes',
    parameters: {},
  },
} satisfies Lesson<Record<string, never>>

export default defineLesson(lesson, MoleHolesLesson)
