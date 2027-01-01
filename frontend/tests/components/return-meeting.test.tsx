import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ReturnMeetingLesson } from '@/features/lessons/modules/return-meeting-speed/ReturnMeetingLesson'

describe('return meeting lesson', () => {
  afterEach(() => vi.useRealTimers())

  it('uses the distance and speed differences to find the meeting time and speed', () => {
    render(<ReturnMeetingLesson parameters={{ cityDistance: 60, returnDistance: 12, speedDifference: 4 }} />)

    expect(screen.getByText('60 − 12 = 48 千米')).toBeInTheDocument()
    expect(screen.getByText('60 + 12 = 72 千米')).toBeInTheDocument()
    expect(screen.getByText('72 − 48 = 24 千米')).toBeInTheDocument()
    expect(screen.getByText('24 ÷ 4 = 6 小时')).toBeInTheDocument()
    expect(screen.getByText('48 ÷ 6 = 8 千米/小时')).toBeInTheDocument()
    expect(screen.getByText(/验算：乙的速度是12千米\/小时/)).toBeInTheDocument()
  })

  it('recalculates the solution for another meeting time', () => {
    render(<ReturnMeetingLesson parameters={{ cityDistance: 50, returnDistance: 10, speedDifference: 5 }} />)

    expect(screen.getByText('60 − 40 = 20 千米')).toBeInTheDocument()
    expect(screen.getByText('20 ÷ 5 = 4 小时')).toBeInTheDocument()
    expect(screen.getByText('40 ÷ 4 = 10 千米/小时')).toBeInTheDocument()
    expect(screen.getByText(/验算：乙的速度是15千米\/小时/)).toBeInTheDocument()
  })

  it('marks rounded intermediate values as approximate', () => {
    render(<ReturnMeetingLesson parameters={{ cityDistance: 30, returnDistance: 1, speedDifference: 3 }} />)

    expect(screen.getByText('2 ÷ 3 ≈ 0.6667 小时')).toBeInTheDocument()
    expect(screen.getByText('29 ÷ 约0.6667 ≈ 43.5 千米/小时')).toBeInTheDocument()
  })

  it('animates the outbound and return journey before meeting', () => {
    vi.useFakeTimers()
    render(<ReturnMeetingLesson parameters={{ cityDistance: 60, returnDistance: 12, speedDifference: 4 }} />)
    const slider = screen.getByRole('slider', { name: '动画与解题进度' })
    expect(screen.getByTestId('return-jia-marker')).toHaveAttribute('transform', 'translate(60 76)')
    expect(screen.getByTestId('return-yi-marker')).toHaveAttribute('transform', 'translate(60 130)')

    fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
    act(() => vi.advanceTimersByTime(2000))
    expect(Number(slider.getAttribute('value'))).toBeCloseTo(2)
    expect(screen.getByTestId('return-jia-marker').getAttribute('transform')).not.toBe('translate(60 76)')
    fireEvent.click(screen.getByRole('button', { name: '暂停演示' }))
    act(() => vi.advanceTimersByTime(500))
    expect(Number(slider.getAttribute('value'))).toBeCloseTo(2)

    fireEvent.change(slider, { target: { value: String(5 * 60 / 72) } })
    expect(screen.getByTestId('return-yi-marker')).toHaveAttribute('transform', 'translate(660 130)')
    fireEvent.change(slider, { target: { value: '4.5' } })
    expect(screen.getByRole('img', { name: /乙到达B城后正在折返/ })).toBeInTheDocument()
    expect(Number(screen.getByTestId('return-yi-marker').getAttribute('transform')?.match(/translate\(([\d.]+)/)?.[1])).toBeLessThan(660)
    fireEvent.change(slider, { target: { value: '5' } })
    expect(screen.getByTestId('return-jia-marker')).toHaveAttribute('transform', 'translate(540 76)')
    expect(screen.getByTestId('return-yi-marker')).toHaveAttribute('transform', 'translate(540 130)')
    expect(screen.getByRole('button', { name: /第 1 步：甲骑行的路程/ })).toHaveAttribute('aria-current', 'step')

    fireEvent.click(screen.getByRole('button', { name: '重新开始' }))
    expect(slider).toHaveValue('0')
    expect(screen.getByTestId('return-yi-marker')).toHaveAttribute('transform', 'translate(60 130)')
    fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
    act(() => vi.advanceTimersByTime(8100))
    expect(screen.getByRole('button', { name: /第 2 步：乙骑行的路程/ })).toHaveAttribute('aria-current', 'step')
  })

  it('synchronizes each reasoning step with its diagram and progress', () => {
    render(<ReturnMeetingLesson parameters={{ cityDistance: 60, returnDistance: 12, speedDifference: 4 }} />)
    const reasoning = screen.getByRole('complementary', { name: '解题思路' })
    const slider = screen.getByRole('slider', { name: '动画与解题进度' })
    const titles = ['甲骑行的路程', '乙骑行的路程', '乙比甲多骑的路程', '相遇时间', '甲的速度']

    titles.forEach((title, index) => {
      const step = within(reasoning).getByRole('button', { name: new RegExp(`第 ${index + 1} 步：${title}`) })
      fireEvent.click(step)
      expect(step).toHaveAttribute('aria-current', 'step')
      expect(slider).toHaveValue(String(5 + index * 3))
      expect(screen.getByText(`第 ${index + 1} 步：${title}`, { selector: '.return-meeting-phase strong' })).toBeInTheDocument()
    })
    fireEvent.change(slider, { target: { value: '11' } })
    expect(screen.getByRole('img', { name: '甲骑48千米，乙骑72千米，乙多骑24千米' })).toBeInTheDocument()
    expect(within(reasoning).getByRole('button', { name: /第 3 步/ })).toHaveAttribute('aria-current', 'step')
  })
})
