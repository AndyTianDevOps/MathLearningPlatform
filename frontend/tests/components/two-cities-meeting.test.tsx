import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { lesson } from '@/features/lessons/modules/two-cities-meeting/lesson'
import { defineLesson } from '@/features/lessons/lessonModule'
import { TwoCitiesMeetingLesson } from '@/features/lessons/modules/two-cities-meeting/TwoCitiesMeetingLesson'
import { LessonContent } from '@/features/lessons/components/LessonContent'

const parameters = { jiaSpeed: 56, yiSpeed: 48, midpointOffset: 16 }

describe('two cities meeting lesson', () => {
  it('reveals the solution and answer when the cars meet', () => {
    render(<TwoCitiesMeetingLesson parameters={parameters} />)

    expect(screen.getByText('16 × 2 = 32 km')).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: /甲车走相同半程再多16千米/,
      }),
    ).toBeInTheDocument()
    expect(screen.queryByText('答：东西两城相距')).not.toBeInTheDocument()

    fireEvent.change(screen.getByRole('slider', { name: '行驶时间' }), {
      target: { value: '4' },
    })

    expect(screen.getByText('32 ÷ (56 − 48) = 4 小时')).toBeInTheDocument()
    expect(screen.getByText('(56 + 48) × 4 = 416 km')).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /速度差，得到4小时/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /合计104千米每小时/ }),
    ).toBeInTheDocument()
    expect(screen.getByText('416 千米')).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /甲车每小时行驶56千米/ }),
    ).toHaveAttribute(
      'aria-label',
      expect.stringContaining('中点偏西16千米处相遇'),
    )
  })

  it('recalculates the diagrams and meeting point for another set of parameters', () => {
    render(<TwoCitiesMeetingLesson parameters={{ jiaSpeed: 60, yiSpeed: 40, midpointOffset: 10 }} />)
    expect(screen.getByText('10 × 2 = 20 km')).toBeInTheDocument()
    expect(screen.getByText('20 ÷ (60 − 40) = 1 小时')).toBeInTheDocument()
    fireEvent.change(screen.getByRole('slider', { name: '行驶时间' }), { target: { value: '1' } })
    expect(screen.getByText('(60 + 40) × 1 = 100 km')).toBeInTheDocument()
    expect(screen.getByText('100 千米')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /中点偏西10千米处相遇/ })).toBeInTheDocument()
  })

  it('supports fractional meeting times and rejects invalid speed relationships', () => {
    const { rerender } = render(<TwoCitiesMeetingLesson parameters={{
      jiaSpeed: 60, yiSpeed: 54, midpointOffset: 1,
    }} />)
    expect(screen.getByText('2 ÷ (60 − 54) ≈ 0.3333 小时')).toBeInTheDocument()
    expect(screen.getByText('(60 + 54) × 约0.3333 ≈ 38 km')).toBeInTheDocument()
    const slider = screen.getByRole('slider', { name: '行驶时间' })
    fireEvent.change(slider, { target: { value: slider.getAttribute('max') } })
    expect(screen.getByText('两车相遇！')).toBeInTheDocument()
    expect(screen.getByText('38 千米')).toBeInTheDocument()
    rerender(<TwoCitiesMeetingLesson parameters={{ ...parameters, jiaSpeed: 48 }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('甲车速度须大于乙车速度')
  })

  it('renders a new lesson using its content and template parameters', () => {
    const newLesson = {
      ...lesson,
      problem: '另一道两城相遇题',
      explanationTitle: '另一道题的思路',
      visualization: {
        ...lesson.visualization,
        parameters: { jiaSpeed: 60, yiSpeed: 40, midpointOffset: 10 },
      },
    }
    const { Visualization } = defineLesson(newLesson, TwoCitiesMeetingLesson)
    render(<LessonContent lesson={newLesson} Visualization={Visualization} />)
    expect(screen.getByText('另一道两城相遇题')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '另一道题的思路' })).toBeInTheDocument()
    expect(screen.getByText('20 ÷ (60 − 40) = 1 小时')).toBeInTheDocument()
  })

  it('registers the problem as its own lesson with the requested statement', () => {
    expect(lesson.id).toBe('two-cities-meeting')
    expect(lesson?.visualization.type).toBe('two-cities-meeting')
    expect(lesson?.explanation).toContain('416千米')
  })
})
