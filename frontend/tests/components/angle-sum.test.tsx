import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AngleSumLesson } from '@/features/lessons/modules/acute-angle-sum/AngleSumLesson'

describe('acute angle sum lesson', () => {
  afterEach(() => vi.useRealTimers())

  it('shows all ten angles and derives the entire angle', () => {
    render(<AngleSumLesson />)

    const diagram = screen.getByRole('img', { name: /从下往上依次是角1、角2、角3、角4/ })
    expect(diagram.querySelectorAll('line.angle-ray')).toHaveLength(5)
    const table = screen.getByRole('table', { name: '所有锐角的分类' })
    expect(within(table).getByRole('row', { name: /1个/ })).toHaveTextContent('∠1、∠2、∠3、∠4')
    expect(within(table).getByRole('row', { name: /2个/ })).toHaveTextContent('∠1+∠2、∠2+∠3、∠3+∠4')
    expect(within(table).getByRole('row', { name: /3个/ })).toHaveTextContent('∠1+∠2+∠3、∠2+∠3+∠4')
    expect(within(table).getByRole('row', { name: /4个/ })).toHaveTextContent('∠AOB')
    const reasoning = screen.getByRole('complementary', { name: '解题过程' })
    expect(reasoning).toHaveTextContent('中间角 = ∠AOB ÷ 2')
    expect(reasoning).toHaveTextContent('总和 = 4 × ∠AOB + 2 × 中间角')
    expect(reasoning).toHaveTextContent('180° ÷ 5 = 36°')
  })

  it('links each of the ten angles to the correct highlighted sectors and group', () => {
    render(<AngleSumLesson />)
    const slider = screen.getByRole('slider', { name: '角度演示进度' })
    const reasoning = screen.getByRole('complementary', { name: '解题过程' })
    const table = screen.getByRole('table', { name: '所有锐角的分类' })
    const examples = [
      ['∠1', [1]], ['∠2', [2]], ['∠3', [3]], ['∠4', [4]],
      ['∠1 + ∠2', [1, 2]], ['∠2 + ∠3', [2, 3]], ['∠3 + ∠4', [3, 4]],
      ['∠1 + ∠2 + ∠3', [1, 2, 3]], ['∠2 + ∠3 + ∠4', [2, 3, 4]],
      ['∠AOB', [1, 2, 3, 4]],
    ] as const

    fireEvent.change(slider, { target: { value: '1' } })
    expect(screen.getByTestId('angle-sector-2')).toHaveClass('is-highlighted')
    expect(screen.getByTestId('angle-sector-3')).toHaveClass('is-highlighted')
    expect(screen.getByTestId('angle-sector-1')).toHaveClass('is-muted')
    fireEvent.click(screen.getByRole('button', { name: '下一步' }))
    expect(screen.getByTestId('angle-sector-1')).toHaveClass('is-highlighted')
    expect(screen.getByTestId('angle-sector-4')).toHaveClass('is-highlighted')
    expect(screen.getByTestId('angle-sector-2')).toHaveClass('is-muted')

    examples.forEach(([label, highlighted], index) => {
      fireEvent.change(slider, { target: { value: String(index + 3) } })
      expect(screen.getByText(`第 ${index + 1} / 10 个角：${label}。`)).toBeInTheDocument()
      for (let sector = 1; sector <= 4; sector++) {
        expect(screen.getByTestId(`angle-sector-${sector}`).classList.contains('is-highlighted'))
          .toBe(highlighted.some((value) => value === sector))
      }
      expect(within(table).getByRole('row', { name: new RegExp(`^${highlighted.length}个`) })).toHaveClass('is-active')
      expect(within(reasoning).getByRole('button', { name: /2. 分组计算所有角的和/ })).toHaveAttribute('aria-current', 'step')
    })

    fireEvent.click(within(reasoning).getByRole('button', { name: /3. 求出 ∠AOB/ }))
    expect(slider).toHaveValue('14')
    expect(screen.getByText('180° ÷ 5 = 36°，所以∠AOB = 36°。')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '上一步' }))
    expect(screen.getByText('全部10个角的和 = 4 × ∠AOB + 2 × 中间角 = 5 × ∠AOB。')).toBeInTheDocument()
    fireEvent.click(within(reasoning).getByRole('button', { name: /1. 观察中间角/ }))
    expect(slider).toHaveValue('1')
  })

  it('plays, pauses, resets and replays the animation', () => {
    vi.useFakeTimers()
    render(<AngleSumLesson />)
    const slider = screen.getByRole('slider', { name: '角度演示进度' })
    fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
    act(() => vi.advanceTimersByTime(4400))
    expect(slider).toHaveValue('2')
    expect(screen.getByText('两侧角：∠1 + ∠4。题目已知它等于中间角。')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '暂停演示' }))
    act(() => vi.advanceTimersByTime(4400))
    expect(slider).toHaveValue('2')
    fireEvent.click(screen.getByRole('button', { name: '重新开始' }))
    expect(slider).toHaveValue('0')
    fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
    act(() => vi.advanceTimersByTime(2200 * 14))
    expect(slider).toHaveValue('14')
    fireEvent.click(screen.getByRole('button', { name: '播放演示' }))
    expect(slider).toHaveValue('0')
  })
})
