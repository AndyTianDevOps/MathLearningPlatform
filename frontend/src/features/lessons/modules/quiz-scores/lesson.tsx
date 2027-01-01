import type { Lesson } from '../../types/lesson.types'
import { defineLesson } from '../../lessonModule'
import { metadata } from './metadata'
import type { QuizScoresParameters } from '../../types/lesson.types'
import { QuizScoresLesson } from './QuizScoresLesson'

export const lesson = {
  ...metadata,
  learningObjectives: [
    '理解答错一题与答对一题的分数差',
    '根据满分和实际得分计算错题数',
    '用柱状图比较各人的错题数',
  ],
  problem:
    '在百科知识竞赛中一共有20道题，答对一题得5分，答错一题扣2分。5名同学参加知识竞赛并且都做完了20道题。明明得了86分，刚刚得了58分，红红得了93分，亮亮得了51分，贝贝得了72分。请根据成绩计算出错误题目的数量，并用柱状图展示出来。',
  explanationTitle: '怎样从成绩求出错题数？',
  explanation:
    '假设20道题全部答对，满分是20 × 5 = 100分。每答错一题，不仅少得5分，还要扣2分，与答对相比相差5 + 2 = 7分。因为每个人都做完了全部题目，错题数就是（满分 − 实际得分）÷ 7。明明错2题，刚刚错6题，红红错1题，亮亮错7题，贝贝错4题。',
  visualization: {
    id: 'quiz-scores-visual',
    type: 'quiz-scores',
    parameters: {
      totalQuestions: 20,
      correctPoints: 5,
      wrongPenalty: 2,
      students: [
        { name: '明明', score: 86 },
        { name: '刚刚', score: 58 },
        { name: '红红', score: 93 },
        { name: '亮亮', score: 51 },
        { name: '贝贝', score: 72 },
      ],
    },
  },
} satisfies Lesson<QuizScoresParameters>

export default defineLesson(lesson, QuizScoresLesson)
