import type { DeductionParameters } from '../../types/lesson.types'

export const sportsDeduction: DeductionParameters = {
  people: ['小红', '小丽', '小玉'],
  activities: ['跳绳', '踢毽子', '打球'],
  clues: [
    '小玉比打球的年龄大。',
    '踢毽子的比小丽年龄小。',
    '小红和踢毽子的不同岁。',
  ],
  steps: [
    {
      title: '小玉不是打球的人',
      explanation: '小玉比打球的人年龄大，所以打球的人不可能是小玉自己。',
      marks: [{ person: '小玉', activity: '打球', status: 'excluded' }],
    },
    {
      title: '排除小丽踢毽子',
      explanation: '踢毽子的人比小丽年龄小。一个人不可能比自己年龄小，所以踢毽子的不是小丽。',
      marks: [{ person: '小丽', activity: '踢毽子', status: 'excluded' }],
    },
    {
      title: '排除小红踢毽子',
      explanation: '小红和踢毽子的人不同岁。如果小红就是踢毽子的人，就会和自己同岁，与线索矛盾，所以踢毽子的不是小红。',
      marks: [{ person: '小红', activity: '踢毽子', status: 'excluded' }],
    },
    {
      title: '确定小玉踢毽子',
      explanation: '三人中，小丽和小红都不踢毽子，只剩下小玉，所以小玉踢毽子。每人只做一种运动，因此小玉也不跳绳。',
      marks: [
        { person: '小玉', activity: '踢毽子', status: 'confirmed' },
        { person: '小玉', activity: '跳绳', status: 'excluded' },
      ],
    },
    {
      title: '小丽比小玉大',
      explanation: '已经知道小玉踢毽子。根据“踢毽子的比小丽年龄小”，可以得出小丽比小玉大。',
      ageOrder: '小丽 ＞ 小玉',
      marks: [],
    },
    {
      title: '串联年龄关系',
      explanation: '小丽比小玉大，题目又说小玉比打球的人大，所以小丽比小玉大，小玉比打球的人大。',
      ageOrder: '小丽 ＞ 小玉 ＞ 打球的人',
      marks: [],
    },
    {
      title: '排除小丽打球',
      explanation: '小丽比小玉大，小玉比打球的人大，所以小丽比打球的人大。一个人不可能比自己年龄大，因此小丽不是打球的人。',
      ageOrder: '小丽 ＞ 小玉 ＞ 打球的人',
      marks: [{ person: '小丽', activity: '打球', status: 'excluded' }],
    },
    {
      title: '确定小红打球',
      explanation: '小玉和小丽都不是打球的人，三人中只剩小红，所以小红打球。每人只做一种运动，因此小红不跳绳。',
      ageOrder: '小丽 ＞ 小玉 ＞ 打球的人（小红）',
      marks: [
        { person: '小红', activity: '打球', status: 'confirmed' },
        { person: '小红', activity: '跳绳', status: 'excluded' },
      ],
    },
    {
      title: '剩下小丽跳绳',
      explanation: '三人各做一种不同的运动。小玉踢毽子，小红打球，所以小丽跳绳。',
      ageOrder: '小丽 ＞ 小玉 ＞ 小红',
      marks: [{ person: '小丽', activity: '跳绳', status: 'confirmed' }],
    },
  ],
}
