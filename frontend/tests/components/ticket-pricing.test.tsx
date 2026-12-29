import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TicketPricingLesson } from '@/features/lessons/components/TicketPricingLesson'
import { lessons } from '@/features/lessons/data/lessons'

describe('ticket pricing lesson', () => {
  it('shows each ticket price and the group minimum from the lesson parameters', () => {
    const parameters = {
      students: 170,
      teachers: 8,
      studentPrice: 40,
      adultPrice: 60,
      groupMinimum: 10,
      groupPrice: 50,
    }
    const { rerender } = render(<TicketPricingLesson parameters={parameters} />)
    const prices = screen.getByRole('region', { name: '门票价格' })
    expect(within(prices).getByText('成人票').parentElement).toHaveTextContent('60 元/人')
    expect(within(prices).getByText('学生票').parentElement).toHaveTextContent('40 元/人')
    expect(within(prices).getByText('团体票').parentElement).toHaveTextContent('50 元/人 10人及以上')

    rerender(<TicketPricingLesson parameters={{ ...parameters, adultPrice: 61, studentPrice: 41, groupPrice: 51, groupMinimum: 11 }} />)
    expect(within(prices).getByText('成人票').parentElement).toHaveTextContent('61 元/人')
    expect(within(prices).getByText('学生票').parentElement).toHaveTextContent('41 元/人')
    expect(within(prices).getByText('团体票').parentElement).toHaveTextContent('51 元/人 11人及以上')
  })

  it('uses the group fare for the teachers and the minimum students, then prices the rest as students', () => {
    const lesson = lessons.find((item) => item.id === 'botanical-garden-tickets')
    if (!lesson || lesson.visualization.type !== 'ticket-pricing') throw new Error('植物园门票课程未注册')
    render(<TicketPricingLesson parameters={lesson.visualization.parameters} />)

    expect(screen.getByText((_, element) =>
      element?.tagName === 'STRONG' &&
      element.textContent?.replace(/\s/g, '') === '170×40+8×60=7280元',
    )).toBeInTheDocument()
    const table = screen.getByRole('table', { name: '最省钱的购票方案' })
    expect(within(table).getByRole('row', { name: /8位老师、2名学生/ })).toHaveTextContent('10 × 50')
    expect(within(table).getByRole('row', { name: /其余学生票/ })).toHaveTextContent('168 × 40')
    expect(screen.getByRole('status', { name: '最省钱的总票价：7220元' })).toBeInTheDocument()
  })

  it('rejects invalid ticket price settings', () => {
    render(<TicketPricingLesson parameters={{
      students: 170,
      teachers: 8,
      studentPrice: 40,
      adultPrice: 60,
      groupMinimum: 0,
      groupPrice: 50,
    }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('门票价格配置无效')
  })
})
