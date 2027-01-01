import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DeductionGridLesson } from '@/features/lessons/modules/sports-logic-deduction/DeductionGridLesson'
import { sportsDeduction } from '@/features/lessons/modules/sports-logic-deduction/sportsDeduction'

describe('sports logic deduction', () => {
  it('reveals justified exclusions, age order and final assignments step by step', () => {
    render(<DeductionGridLesson parameters={sportsDeduction} />)
    const table = within(screen.getByRole('table', { name: '人物和运动项目排除表' }))
    const next = screen.getByRole('button', { name: '下一步' })

    expect(table.getByRole('cell', { name: '小玉，打球：待推理' })).toBeInTheDocument()
    expect(screen.queryByText('最终答案')).not.toBeInTheDocument()
    fireEvent.click(next)
    expect(table.getByRole('cell', { name: '小玉，打球：排除' })).toBeInTheDocument()
    fireEvent.click(next)
    expect(table.getByRole('cell', { name: '小丽，踢毽子：排除' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小红，踢毽子：待推理' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小玉，踢毽子：待推理' })).toBeInTheDocument()
    expect(screen.getByText('踢毽子的人比小丽年龄小。一个人不可能比自己年龄小，所以踢毽子的不是小丽。')).toBeInTheDocument()
    fireEvent.click(next)
    expect(table.getByRole('cell', { name: '小红，踢毽子：排除' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小玉，踢毽子：待推理' })).toBeInTheDocument()
    expect(screen.getByText(/如果小红就是踢毽子的人/)).toBeInTheDocument()
    fireEvent.click(next)
    expect(table.getByRole('cell', { name: '小玉，踢毽子：确定' })).toBeInTheDocument()
    expect(screen.getByText(/小丽和小红都不踢毽子，只剩下小玉/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '上一步' }))
    expect(table.getByRole('cell', { name: '小玉，踢毽子：待推理' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小红，踢毽子：排除' })).toBeInTheDocument()
    fireEvent.click(next)
    fireEvent.click(next)
    expect(screen.getByText('小丽 ＞ 小玉')).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小丽，打球：待推理' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小红，打球：待推理' })).toBeInTheDocument()
    fireEvent.click(next)
    expect(screen.getByText('小丽 ＞ 小玉 ＞ 打球的人')).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小丽，打球：待推理' })).toBeInTheDocument()
    fireEvent.click(next)
    expect(table.getByRole('cell', { name: '小丽，打球：排除' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小红，打球：待推理' })).toBeInTheDocument()
    expect(screen.getByText(/小丽比打球的人大。一个人不可能比自己年龄大/)).toBeInTheDocument()
    fireEvent.click(next)
    expect(screen.getByText('小丽 ＞ 小玉 ＞ 打球的人（小红）')).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小丽，打球：排除' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小红，打球：确定' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '上一步' }))
    expect(table.getByRole('cell', { name: '小红，打球：待推理' })).toBeInTheDocument()
    expect(table.getByRole('cell', { name: '小丽，打球：排除' })).toBeInTheDocument()
    fireEvent.click(next)
    fireEvent.click(next)
    expect(table.getByRole('cell', { name: '小丽，跳绳：确定' })).toBeInTheDocument()
    expect(screen.getByText('小红：打球')).toBeInTheDocument()
    expect(screen.getByText('小丽：跳绳')).toBeInTheDocument()
    expect(screen.getByText('小玉：踢毽子')).toBeInTheDocument()
    expect(next).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: '上一步' }))
    expect(table.getByRole('cell', { name: '小丽，跳绳：待推理' })).toBeInTheDocument()
    expect(screen.queryByText('最终答案')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '重新开始' }))
    expect(table.getByRole('cell', { name: '小玉，打球：待推理' })).toBeInTheDocument()
  })

  it('has a unique activity assignment satisfying all three age clues', () => {
    const people = ['小红', '小丽', '小玉']
    const solutions = new Set<string>()
    for (const rope of people) {
      for (const shuttle of people.filter((person) => person !== rope)) {
        const ball = people.find((person) => person !== rope && person !== shuttle)
        if (!ball) throw new Error('Missing ball player')
        for (let hong = 1; hong <= 3; hong++) {
          for (let li = 1; li <= 3; li++) {
            for (let yu = 1; yu <= 3; yu++) {
              const age: Record<string, number> = { 小红: hong, 小丽: li, 小玉: yu }
              if (yu > age[ball] && age[shuttle] < li && hong !== age[shuttle]) {
                solutions.add(`${rope},${shuttle},${ball}`)
              }
            }
          }
        }
      }
    }
    expect([...solutions]).toEqual(['小丽,小玉,小红'])
  })
})
