import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from '@/app/App'

describe('student navigation', () => {
  it('opens dashboard, grade, subject and lesson pages', async () => {
    window.history.pushState({}, '', '/')
    const user = userEvent.setup()
    render(<App />)
    expect(
      screen.getByRole('heading', { name: '今天，发现数学的乐趣！' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /查看全部课程/ }))
    expect(
      screen.getByRole('heading', { name: '选择你的年级' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /三年级/ }))
    expect(
      screen.getByRole('heading', { name: '三年级 · 学习领域' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /数与代数/ }))
    await user.click(screen.getByRole('link', { name: /认识分数/ }))
    expect(
      await screen.findByRole('heading', { name: '认识分数' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: '4等份，选中1份' }),
    ).toBeInTheDocument()
  })
})
