import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QuizScoresLesson } from '@/features/lessons/components/QuizScoresLesson'
import { lessons } from '@/features/lessons/data/lessons'

describe('quiz scores lesson', () => {
  it('calculates and charts the five students’ wrong answers', () => {
    const lesson = lessons.find((item) => item.id === 'quiz-scores')
    if (!lesson || lesson.visualization.type !== 'quiz-scores') throw new Error('竞赛课程未注册')
    render(<QuizScoresLesson parameters={lesson.visualization.parameters} />)

    expect(screen.getByText('20 × 5 = 100 分')).toBeInTheDocument()
    expect(screen.getByText('5 + 2 = 7 分')).toBeInTheDocument()
    const chart = screen.getByRole('img', { name: '错题数柱状图：明明2题，刚刚6题，红红1题，亮亮7题，贝贝4题' })
    expect(chart).toBeInTheDocument()
    expect(Array.from(chart.querySelectorAll('.quiz-chart-axis')).map((tick) => tick.textContent))
      .toEqual(['0', '1', '2', '3', '4', '5', '6', '7', '题'])
    const table = screen.getByRole('table', { name: '成绩与错题数' })
    for (const [name, score, wrong] of [
      ['明明', 86, 2], ['刚刚', 58, 6], ['红红', 93, 1], ['亮亮', 51, 7], ['贝贝', 72, 4],
    ] as const) {
      const row = within(table).getByRole('row', { name: new RegExp(name) })
      expect(row).toHaveTextContent(`${score}分`)
      expect(row).toHaveTextContent(`(${100} − ${score}) ÷ 7`)
      expect(row).toHaveTextContent(`${wrong}题`)
      expect(screen.getByTestId(`quiz-bar-${name}`)).toHaveAttribute('height', String(wrong / 7 * 180))
    }
  })

  it('handles a perfect score and rejects an impossible score', () => {
    const parameters = { totalQuestions: 20, correctPoints: 5, wrongPenalty: 2, students: [{ name: '小明', score: 100 }] }
    const { rerender } = render(<QuizScoresLesson parameters={parameters} />)
    expect(screen.getByRole('img', { name: '错题数柱状图：小明0题' })).toBeInTheDocument()
    expect(screen.getByTestId('quiz-bar-小明')).toHaveAttribute('height', '0')
    expect(Array.from(screen.getByRole('img').querySelectorAll('.quiz-chart-axis')).map((tick) => tick.textContent))
      .toEqual(['0', '1', '题'])
    rerender(<QuizScoresLesson parameters={{ ...parameters, students: [{ name: '小明', score: 99 }] }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('竞赛成绩配置无效')
  })
})
