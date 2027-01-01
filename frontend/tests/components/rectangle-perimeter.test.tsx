import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RectanglePerimeterLesson } from '@/features/lessons/modules/rectangle-area-perimeter/RectanglePerimeterLesson'

describe('rectangle perimeter lesson', () => {
  it('shows the three added regions and derives the original perimeter', () => {
    render(<RectanglePerimeterLesson />)

    const diagram = screen.getByRole('img', { name: /两个长条和一个边长为7厘米的小正方形/ })
    expect(diagram.querySelectorAll('rect.rectangle-strip')).toHaveLength(2)
    expect(diagram.querySelectorAll('rect.rectangle-square')).toHaveLength(1)
    expect(diagram).toHaveTextContent('长 × 7')
    expect(diagram).toHaveTextContent('宽 × 7')
    expect(diagram).toHaveTextContent('7 × 7')
    const reasoning = screen.getByRole('complementary', { name: '解题过程' })
    expect(reasoning).toHaveTextContent('7 × 7 = 49 平方厘米')
    expect(reasoning).toHaveTextContent('161 − 49 = 112 平方厘米')
    expect(reasoning).toHaveTextContent('112 ÷ 7 = 16 厘米')
    expect(reasoning).toHaveTextContent('16 × 2 = 32 厘米')
    expect(screen.getByText(/示意图不按比例绘制/)).toBeInTheDocument()
  })
})
