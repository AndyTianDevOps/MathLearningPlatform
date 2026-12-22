import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { lessons } from '@/features/lessons/data/lessons'
import { TwoCitiesMeetingLesson } from '@/features/lessons/components/TwoCitiesMeetingLesson'

describe('two cities meeting lesson', () => {
  it('reveals the solution and answer when the cars meet', () => {
    render(<TwoCitiesMeetingLesson />)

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

  it('registers the problem as its own lesson with the requested statement', () => {
    const lesson = lessons.find((item) => item.id === 'two-cities-meeting')

    expect(lesson).toBeDefined()
    expect(lesson?.visualization.type).toBe('two-cities-meeting')
    expect(lesson?.explanation).toContain('416千米')
  })
})
