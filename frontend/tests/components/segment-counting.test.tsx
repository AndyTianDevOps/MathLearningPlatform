import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SegmentCountingLesson } from '@/features/lessons/modules/counting-line-segments/SegmentCountingLesson'
import { segmentFigures } from '@/features/lessons/modules/counting-line-segments/segmentFigures'

describe('line segment counting lesson', () => {
  it('counts all 10 triangle segments and highlights each one', () => {
    render(<SegmentCountingLesson parameters={{ figures: segmentFigures }} />)
    const triangle = within(screen.getByRole('region', { name: '三角形线段计数' }))
    const star = within(screen.getByRole('region', { name: '五角星线段计数' }))

    expect(triangle.getByText('合计：6 + 1 + 1 + 1 + 1 = 10 条')).toBeInTheDocument()
    expect(star.getByText('合计：6 + 6 + 6 + 6 + 6 = 30 条')).toBeInTheDocument()

    const names = ['BC', 'BD', 'BE', 'CD', 'CE', 'DE', 'AB', 'AC', 'AD', 'AE']
    names.forEach((name) => {
      fireEvent.click(triangle.getByRole('button', { name: '三角形下一条' }))
      expect(triangle.getByRole('img', { name: `三角形，当前高亮线段${name}` })).toBeInTheDocument()
    })
    expect(triangle.getByText(/已数 10 条/)).toHaveTextContent(names.join('、'))
    expect(triangle.getByRole('button', { name: '三角形下一条' })).toBeDisabled()
    expect(star.getByText('已数 0 条')).toBeInTheDocument()
    fireEvent.click(triangle.getByRole('button', { name: '三角形上一条' }))
    expect(triangle.getByRole('img', { name: /当前高亮线段AD/ })).toBeInTheDocument()
    fireEvent.click(triangle.getByRole('button', { name: '三角形重新开始' }))
    expect(triangle.getByText('已数 0 条')).toBeInTheDocument()
  })

  it('counts 30 distinct straight segments on the pentagram', () => {
    render(<SegmentCountingLesson parameters={{ figures: segmentFigures }} />)
    const star = within(screen.getByRole('region', { name: '五角星线段计数' }))
    const names: string[] = []
    for (let step = 0; step < 30; step++) {
      fireEvent.click(star.getByRole('button', { name: '五角星下一条' }))
      const label = star.getByRole('img').getAttribute('aria-label')
      const name = label?.match(/线段([A-Z]{2})$/)?.[1]
      expect(name).toBeDefined()
      if (name) names.push([...name].sort().join(''))
    }
    expect(new Set(names).size).toBe(30)
    expect(star.getByText(/已数 30 条/)).toBeInTheDocument()
    expect(star.getByRole('button', { name: '五角星下一条' })).toBeDisabled()
  })

  it('places each configured point on its straight stroke', () => {
    for (const figure of segmentFigures) {
      const points = new Map(figure.points.map((point) => [point.id, point]))
      for (const stroke of figure.strokes) {
        const first = points.get(stroke.points[0])
        const last = points.get(stroke.points[stroke.points.length - 1])
        expect(first).toBeDefined()
        expect(last).toBeDefined()
        if (!first || !last) throw new Error('Missing stroke endpoint')
        for (const id of stroke.points) {
          const point = points.get(id)
          if (!point) throw new Error(`Missing point ${id}`)
          const cross = (last.x - first.x) * (point.y - first.y) -
            (last.y - first.y) * (point.x - first.x)
          expect(Math.abs(cross)).toBeLessThan(0.000001)
        }
      }
    }
  })

  it('plays and pauses the demonstration independently for each figure', () => {
    vi.useFakeTimers()
    try {
      render(<SegmentCountingLesson parameters={{ figures: segmentFigures }} />)
      const triangle = within(screen.getByRole('region', { name: '三角形线段计数' }))
      const star = within(screen.getByRole('region', { name: '五角星线段计数' }))
      fireEvent.click(triangle.getByRole('button', { name: '三角形播放' }))
      act(() => vi.advanceTimersByTime(1800))
      expect(triangle.getByText(/已数 2 条/)).toBeInTheDocument()
      expect(star.getByText('已数 0 条')).toBeInTheDocument()
      fireEvent.click(triangle.getByRole('button', { name: '三角形暂停' }))
      act(() => vi.advanceTimersByTime(1800))
      expect(triangle.getByText(/已数 2 条/)).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })
})
