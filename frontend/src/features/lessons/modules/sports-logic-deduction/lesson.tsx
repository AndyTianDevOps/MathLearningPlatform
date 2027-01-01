import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { DeductionParameters } from '../../types/lesson.types'
import { DeductionGridLesson } from './DeductionGridLesson'
import { sportsDeduction } from './sportsDeduction'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '从年龄线索中排除不可能的对应关系',
    '利用年龄大小的传递关系推理',
    '用表格记录并验证推理结果',
  ],
  problem:
    '小红、小丽、小玉在一起做运动。一个在跳绳，一个在踢毽子，一个在打球。小玉比打球的年龄大，踢毽子的比小丽年龄小，小红和踢毽子的不同岁。请问，谁在跳绳？谁在踢毽子？谁在打球？',
  explanationTitle: '怎样利用年龄关系推理？',
  explanation:
    '踢毽子的人比小丽小，所以不是小丽；小红与踢毽子的人不同岁，也不是小红，因此小玉踢毽子。小丽比小玉大，小玉又比打球的人大，所以小丽不是打球的人。小玉也不是打球的人，打球的只能是小红。剩下小丽跳绳。',
  visualization: {
    id: 'sports-logic-deduction-visual',
    type: 'deduction-grid',
    parameters: sportsDeduction,
  },
} satisfies Lesson<DeductionParameters>

export default defineLesson(lesson, DeductionGridLesson)
