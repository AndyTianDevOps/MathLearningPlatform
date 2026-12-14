import type { Subject } from '@/types/curriculum.types'

export const subjects: Subject[] = [
  {
    id: 'numbers',
    title: '数与代数',
    description: '发现数字的规律',
    color: 'mint',
    symbol: '＋',
  },
  {
    id: 'geometry',
    title: '图形与几何',
    description: '认识奇妙的形状',
    color: 'blue',
    symbol: '△',
  },
  {
    id: 'statistics',
    title: '统计与概率',
    description: '让数据告诉你答案',
    color: 'yellow',
    symbol: '▥',
  },
  {
    id: 'practice',
    title: '综合与实践',
    description: '用数学解决问题',
    color: 'coral',
    symbol: '✳',
  },
]
