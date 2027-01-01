import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LessonContent } from '@/features/lessons/components/LessonContent'
import lessonModule from '@/features/lessons/modules/missing-parentheses/lesson'

describe('missing parentheses lesson', () => {
  it('explains the missing three triangles and checks both results', () => {
    render(<LessonContent lesson={lessonModule.lesson} Visualization={lessonModule.Visualization} />)

    expect(screen.getByRole('region', { name: '题目内容' })).toHaveTextContent('小了270')
    expect(screen.getByRole('img', { name: /错误结果少了3个▲，也就是270/ })).toBeInTheDocument()
    const reasoning = screen.getByRole('complementary', { name: '解题过程' })
    expect(within(reasoning).getByText('270 ÷ 3 = 90')).toBeInTheDocument()
    expect(within(reasoning).getByText('（90 + 25）× 4 = 460')).toBeInTheDocument()
    expect(within(reasoning).getByText('90 + 25 × 4 = 190')).toBeInTheDocument()
    expect(within(reasoning).getByText('460 − 190 = 270')).toBeInTheDocument()
  })
})
