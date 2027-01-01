import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { MoleHolesLesson } from '@/features/lessons/modules/mole-hole-routes/MoleHolesLesson'

describe('mole hole routes lesson', () => {
  it('counts each undirected connection once and explains the answer', async () => {
    const user = userEvent.setup()
    render(<MoleHolesLesson />)

    expect(screen.getByText(/往返算同一条线路/)).toBeInTheDocument()
    expect(screen.getByText(/反向算不同线路，则28条不对应整数个洞口/)).toBeInTheDocument()
    const reasoning = screen.getByRole('complementary', { name: '解题过程' })
    expect(reasoning).toHaveTextContent('7 + 6 + 5 + 4 + 3 + 2 + 1 = 28 条')
    expect(reasoning).toHaveTextContent('8 × 7 ÷ 2 = 28 条')
    expect(reasoning).toHaveTextContent('8 个洞口')

    for (let hole = 1; hole <= 8; hole++) {
      await user.click(screen.getByRole('button', { name: `${hole}号洞口` }))
      expect(screen.getByRole('button', { name: `${hole}号洞口` })).toHaveAttribute('aria-pressed', 'true')
      const diagram = screen.getByRole('img', { name: hole === 8 ? /洞口8右侧没有洞口/ : new RegExp(`洞口${hole}与右侧洞口`) })
      expect(diagram.querySelectorAll('path.mole-holes-route')).toHaveLength(8 - hole)
      expect(diagram.querySelectorAll('circle.mole-hole')).toHaveLength(8)
    }
  })
})
