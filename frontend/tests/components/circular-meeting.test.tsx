import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CircularMeetingLesson } from '@/features/lessons/components/CircularMeetingLesson'

describe('circular path meeting visualization', () => {
  it('shows both walkers meeting after 14 minutes and calculates the track length', () => {
    render(<CircularMeetingLesson />)

    expect(screen.getByText('112 × 14 = 1568 米')).toBeInTheDocument()
    expect(screen.getByText('1568 米')).toBeInTheDocument()

    fireEvent.change(screen.getByRole('slider', { name: '散步时间' }), {
      target: { value: '14' },
    })

    expect(screen.getByRole('slider', { name: '散步时间' })).toHaveValue('14')
    expect(screen.getByText('相遇了！')).toBeInTheDocument()
    expect(screen.getByRole('img')).toHaveAttribute(
      'aria-label',
      expect.stringContaining('两人相遇'),
    )
  })
})
