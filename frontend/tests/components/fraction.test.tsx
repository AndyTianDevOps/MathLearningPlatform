import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SvgRenderer } from '@/engines/visualization/renderers/SvgRenderer'
import { FractionLesson } from '@/features/fractions/components/FractionLesson'
import { DEFAULT_FRACTION } from '@/features/fractions/data/fractions.data'
import { FractionView } from '@/features/lessons/modules/fraction-introduction/FractionView'

describe('fraction visualization', () => {
  it('rejects malformed course configuration before rendering the fraction', () => {
    const invalidParameters = JSON.parse('{"numerator":1,"denominator":4,"shape":"triangle","showLabels":true,"interactive":true}')
    render(<FractionView parameters={invalidParameters} />)
    expect(screen.getByRole('alert')).toHaveTextContent('分数配置无效')
  })

  it('renders actual equal sectors and updates numerator and denominator', async () => {
    const user = userEvent.setup()
    render(<FractionLesson />)
    expect(screen.getAllByTestId('fraction-sector')).toHaveLength(4)
    expect(
      screen.getByRole('img', { name: '4等份，选中1份' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '增加分子' }))
    expect(
      screen.getByRole('img', { name: '4等份，选中2份' }),
    ).toBeInTheDocument()
    expect(
      screen
        .getAllByTestId('fraction-sector')
        .filter((element) => element.getAttribute('data-selected') === 'true'),
    ).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: '增加分母' }))
    expect(screen.getAllByTestId('fraction-sector')).toHaveLength(5)
    await user.click(screen.getByRole('button', { name: '重置' }))
    expect(
      screen.getByRole('img', { name: '4等份，选中1份' }),
    ).toBeInTheDocument()
  })
  it('handles invalid configurations safely and renders rectangles', () => {
    const { rerender } = render(
      <SvgRenderer parameters={{ ...DEFAULT_FRACTION, denominator: 0 }} />,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('无法显示')
    rerender(
      <SvgRenderer parameters={{ ...DEFAULT_FRACTION, shape: 'rectangle' }} />,
    )
    expect(screen.getAllByTestId('fraction-sector')[0].tagName).toBe('rect')
  })
  it('handles invalid lesson parameters and stops a demonstration at the chosen numerator', async () => {
    const user = userEvent.setup()
    const { rerender } = render(
      <FractionLesson
        initialParameters={{ ...DEFAULT_FRACTION, denominator: 1.5 }}
      />,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('无法显示')
    rerender(
      <FractionLesson
        key="valid"
        initialParameters={{ ...DEFAULT_FRACTION, numerator: 2 }}
      />,
    )
    await user.click(screen.getByRole('button', { name: '下一步' }))
    expect(
      screen.getByRole('img', { name: '4等份，选中1份' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '下一步' }))
    expect(
      screen.getByRole('img', { name: '4等份，选中2份' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '下一步' }))
    expect(
      screen.getByRole('img', { name: '4等份，选中2份' }),
    ).toBeInTheDocument()
  })
  it('uses pointer events for touch-compatible drag selection', () => {
    const onChange = vi.fn()
    render(
      <SvgRenderer
        parameters={DEFAULT_FRACTION}
        onNumeratorChange={onChange}
      />,
    )
    const svg = screen.getByRole('img')
    vi.spyOn(svg, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 300,
      bottom: 300,
      width: 300,
      height: 300,
      toJSON: () => ({}),
    })
    if (!window.PointerEvent) {
      class TestPointerEvent extends MouseEvent {
        pointerId: number
        constructor(type: string, init: PointerEventInit = {}) {
          super(type, init)
          this.pointerId = init.pointerId ?? 0
        }
      }
      Object.defineProperty(window, 'PointerEvent', {
        value: TestPointerEvent,
        configurable: true,
      })
    }
    fireEvent.pointerDown(svg, {
      pointerId: 1,
      pointerType: 'touch',
      clientX: 250,
      clientY: 150,
    })
    fireEvent.pointerMove(svg, {
      pointerId: 1,
      pointerType: 'touch',
      clientX: 150,
      clientY: 250,
    })
    fireEvent.pointerUp(svg, { pointerId: 1, pointerType: 'touch' })
    expect(onChange).toHaveBeenCalled()
  })
})
