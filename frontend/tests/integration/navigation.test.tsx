import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from '@/app/App'

describe('student navigation', () => {
  it('opens the missing parentheses lesson from fourth-grade numbers and returns', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=numbers')
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /漏掉括号的计算/ }))
    expect(await screen.findByRole('heading', { name: '漏掉括号的计算' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /错误结果少了3个▲/ })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: '解题过程' })).toHaveTextContent('（90 + 25）× 4 = 460')
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=numbers')
    expect(screen.getByRole('link', { name: /漏掉括号的计算/ })).toBeInTheDocument()
  })

  it('opens the mole hole routes lesson and returns to numbers', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=numbers')
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /鼹鼠的洞口线路/ }))
    expect(await screen.findByRole('heading', { name: '鼹鼠的洞口线路' })).toBeInTheDocument()
    expect(screen.getByText('数与代数 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /8个洞口排成一排/ })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=numbers')
    expect(screen.getByRole('link', { name: /鼹鼠的洞口线路/ })).toBeInTheDocument()
  })

  it('opens the fourth-grade quiz scores lesson', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=numbers')
    const user = userEvent.setup()
    render(<App />)
    expect(screen.queryByRole('link', { name: /竞赛成绩与错题数/ })).not.toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /统计与概率/ }))
    await user.click(screen.getByRole('link', { name: /竞赛成绩与错题数/ }))
    expect(await screen.findByRole('heading', { name: '竞赛成绩与错题数' })).toBeInTheDocument()
    expect(screen.getByText('统计与概率 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /明明2题，刚刚6题，红红1题，亮亮7题，贝贝4题/ })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=statistics')
    expect(screen.getByRole('link', { name: /竞赛成绩与错题数/ })).toBeInTheDocument()
  })

  it('opens the fourth-grade sports deduction lesson from practice', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=practice')
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /三个人的运动项目/ }))
    expect(await screen.findByRole('heading', { name: '三个人的运动项目' })).toBeInTheDocument()
    expect(screen.getByText('综合与实践 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '题目内容' })).toHaveTextContent('小红和踢毽子的不同岁')
    expect(screen.getByRole('table', { name: '人物和运动项目排除表' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=practice')
    expect(screen.getByRole('link', { name: /三个人的运动项目/ })).toBeInTheDocument()
  })

  it('lists the botanical garden ticket lesson under practice and returns there', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=numbers')
    const user = userEvent.setup()
    render(<App />)
    expect(screen.queryByRole('link', { name: /植物园门票怎么买最省钱/ })).not.toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /综合与实践/ }))
    await user.click(screen.getByRole('link', { name: /植物园门票怎么买最省钱/ }))
    expect(await screen.findByRole('heading', { name: '植物园门票怎么买最省钱' })).toBeInTheDocument()
    expect(screen.getByText('综合与实践 · 四年级')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=practice')
    expect(screen.getByRole('link', { name: /植物园门票怎么买最省钱/ })).toBeInTheDocument()
  })

  it('opens the fourth-grade geometry lesson and returns to geometry', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=geometry')
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /数一数图形中的线段/ }))
    expect(await screen.findByRole('heading', { name: '数一数图形中的线段' })).toBeInTheDocument()
    expect(screen.getByText('图形与几何 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '题目内容' })).toHaveTextContent('五角星')
    expect(screen.getByRole('region', { name: '三角形线段计数' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '五角星线段计数' })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=geometry')
    expect(screen.getByRole('link', { name: /数一数图形中的线段/ })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /锐角里的角度之和/ }))
    expect(await screen.findByRole('heading', { name: '锐角里的角度之和' })).toBeInTheDocument()
    expect(screen.getByText('图形与几何 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /锐角AOB由五条射线/ })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: '解题过程' })).toHaveTextContent('180° ÷ 5 = 36°')
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=geometry')
    expect(screen.getByRole('link', { name: /锐角里的角度之和/ })).toBeInTheDocument()
  })

  it('opens the rectangle perimeter lesson from geometry and returns there', async () => {
    window.history.pushState({}, '', '/grades/4/subjects?subject=geometry')
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('link', { name: /长方形面积增加与周长/ }))
    expect(await screen.findByRole('heading', { name: '长方形面积增加与周长' })).toBeInTheDocument()
    expect(screen.getByText('图形与几何 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /两个长条和一个边长为7厘米的小正方形/ })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: '解题过程' })).toHaveTextContent('16 × 2 = 32 厘米')
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(window.location.search).toBe('?subject=geometry')
    expect(screen.getByRole('link', { name: /长方形面积增加与周长/ })).toBeInTheDocument()
  })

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
    await user.click(screen.getByRole('link', { name: /到站折返后的相遇问题/ }))
    expect(
      await screen.findByRole('heading', { name: '到站折返后的相遇问题' }),
    ).toBeInTheDocument()
    expect(screen.getByText('数与代数 · 四年级')).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: '解题思路' })).toHaveTextContent(
      /甲的速度是\s*8\s*千米\/小时/,
    )
    expect(screen.getByText('72 − 48 = 24 千米')).toBeInTheDocument()
    expect(screen.getByText('24 ÷ 4 = 6 小时')).toBeInTheDocument()
    expect(screen.getByText('48 ÷ 6 = 8 千米/小时')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /返回课程/ }))
    expect(
      screen.getByRole('link', { name: /到站折返后的相遇问题/ }),
    ).toBeInTheDocument()
  })
})
