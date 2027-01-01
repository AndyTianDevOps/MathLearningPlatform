import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LessonContent } from '@/features/lessons/components/LessonContent'
import { lessons } from '@/features/lessons/data/lessons'

describe('missing parentheses lesson', () => {
  it('explains the missing three triangles and checks both results', () => {
    const lesson = lessons.find((item) => item.id === 'missing-parentheses')
    if (!lesson) throw new Error('漏掉括号课程未注册')
    render(<LessonContent lesson={lesson} />)

    expect(screen.getByRole('region', { name: '题目内容' })).toHaveTextContent('小了270')
    expect(screen.getByRole('img', { name: /错误结果少了3个▲，也就是270/ })).toBeInTheDocument()
    const reasoning = screen.getByRole('complementary', { name: '解题过程' })
    expect(within(reasoning).getByText('270 ÷ 3 = 90')).toBeInTheDocument()
    expect(within(reasoning).getByText('（90 + 25）× 4 = 460')).toBeInTheDocument()
    expect(within(reasoning).getByText('90 + 25 × 4 = 190')).toBeInTheDocument()
    expect(within(reasoning).getByText('460 − 190 = 270')).toBeInTheDocument()
  })
})
