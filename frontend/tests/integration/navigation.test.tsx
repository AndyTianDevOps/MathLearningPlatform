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
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(
      screen.queryByRole('link', { name: /环形路上的相遇问题/ }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /两城之间的相遇问题/ }),
    ).not.toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: '首页' }))
    await user.click(screen.getByRole('link', { name: /查看全部课程/ }))
    await user.click(screen.getByRole('link', { name: /四年级/ }))
    expect(
      screen.getByRole('heading', { name: '四年级 · 学习领域' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /数与代数/ }))
    await user.click(screen.getByRole('link', { name: /环形路上的相遇问题/ }))
    expect(
      await screen.findByRole('heading', { name: '环形路上的相遇问题' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        '母女二人在一条环形路上散步，她们同时从同一地点出发，相背而行，14分钟后相遇。已知母亲每分钟走63米，女儿每分钟走49米。求这条环形路的长度？',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('112 × 14 = 1568 米')).toBeInTheDocument()
    expect(screen.getByText('数与代数 · 四年级')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(
      screen.getByRole('heading', { name: '四年级 · 学习领域' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /环形路上的相遇问题/ }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /两城之间的相遇问题/ }))
    expect(
      await screen.findByRole('heading', { name: '两城之间的相遇问题' }),
    ).toBeInTheDocument()
    expect(screen.getByText('数与代数 · 四年级')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(
      screen.getByRole('heading', { name: '四年级 · 学习领域' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /两城之间的相遇问题/ }),
    ).toBeInTheDocument()
  })
})
