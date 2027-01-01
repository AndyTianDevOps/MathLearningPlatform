import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CircularMeetingLesson } from '@/features/lessons/modules/circular-path-meeting/CircularMeetingLesson'

const parameters = {
  firstName: '母亲', firstMarker: '妈', firstSpeed: 63,
  secondName: '女儿', secondMarker: '女', secondSpeed: 49,
  meetingMinutes: 14,
}

describe('circular path meeting visualization', () => {
  it('shows both walkers meeting after 14 minutes and calculates the track length', () => {
    render(<CircularMeetingLesson parameters={parameters} />)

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

  it('uses the supplied names, speeds and duration for the visualization and calculation', () => {
    render(<CircularMeetingLesson parameters={{
      ...parameters, firstName: '小明', firstMarker: '明', firstSpeed: 70,
      secondName: '小红', secondMarker: '红', secondSpeed: 50, meetingMinutes: 10,
    }} />)
    expect(screen.getByText('70 + 50 = 120 米')).toBeInTheDocument()
    expect(screen.getByText('120 × 10 = 1200 米')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /小明每分钟走70米，小红每分钟走50米/ })).toBeInTheDocument()
    fireEvent.change(screen.getByRole('slider', { name: '散步时间' }), { target: { value: '10' } })
    expect(screen.getByText('相遇了！')).toBeInTheDocument()
  })

  it('reports invalid parameters instead of drawing an invalid track', () => {
    render(<CircularMeetingLesson parameters={{ ...parameters, meetingMinutes: 0 }} />)
    expect(screen.getByRole('alert')).toHaveTextContent('环形路相遇配置无效')
  })

  it('plays, pauses, seeks and resets with the shared controls', () => {
    vi.useFakeTimers()
    try {
      render(<CircularMeetingLesson parameters={parameters} />)
      fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
      act(() => vi.advanceTimersByTime(360))
      expect(screen.getByRole('slider', { name: '散步时间' })).toHaveValue('0.5')
      fireEvent.click(screen.getByRole('button', { name: '暂停演示' }))
      act(() => vi.advanceTimersByTime(360))
      expect(screen.getByRole('slider', { name: '散步时间' })).toHaveValue('0.5')
      fireEvent.change(screen.getByRole('slider', { name: '散步时间' }), { target: { value: '14' } })
      fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
      act(() => vi.advanceTimersByTime(180))
      expect(screen.getByRole('slider', { name: '散步时间' })).toHaveValue('0.25')
      fireEvent.click(screen.getByRole('button', { name: '重新开始' }))
      expect(screen.getByRole('slider', { name: '散步时间' })).toHaveValue('0')
    } finally {
      vi.useRealTimers()
    }
  })
})
