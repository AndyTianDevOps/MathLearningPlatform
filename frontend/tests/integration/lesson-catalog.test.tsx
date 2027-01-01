import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { lessonCatalog } from '@/features/lessons/catalog'
import { LessonPage } from '@/features/lessons/pages/LessonPage'
import { mockLessonService } from '@/services/mock/mockLessonService'

describe('lesson catalog', () => {
  it('loads each catalog entry with matching metadata and a view', async () => {
    expect(new Set(lessonCatalog.map((entry) => entry.id)).size).toBe(lessonCatalog.length)
    for (const { load, ...summary } of lessonCatalog) {
      const { default: module } = await load()
      expect(module.lesson).toMatchObject(summary)
      expect(typeof module.Visualization).toBe('function')
    }
    expect(await mockLessonService.getById('unknown-lesson')).toBeUndefined()
  })

  it('does not load lesson modules when listing the catalog', async () => {
    const entry = lessonCatalog[0]
    const load = vi.spyOn(entry, 'load')
    try {
      const summaries = await mockLessonService.getSummaries()
      expect(summaries[0]).not.toHaveProperty('load')
      expect(load).not.toHaveBeenCalled()
      await mockLessonService.getById(entry.id)
      expect(load).toHaveBeenCalledOnce()
    } finally {
      load.mockRestore()
    }
  })

  it('keeps the existing service methods returning complete lessons', async () => {
    const lesson = await mockLessonService.getById('missing-parentheses')
    const lessons = await mockLessonService.getAll()
    expect(lesson?.problem).toContain('小了270')
    expect(lessons.find((item) => item.id === lesson?.id)).toEqual(lesson)
  })

  it('rejects a catalog entry that loads the wrong lesson', async () => {
    const [first, second] = lessonCatalog
    const load = vi.spyOn(first, 'load').mockResolvedValueOnce(await second.load())
    try {
      await expect(mockLessonService.getModuleById(first.id)).rejects.toThrow('课程目录与模块 ID 不一致')
    } finally {
      load.mockRestore()
    }
  })

  it('distinguishes an unknown lesson from a loading failure', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    try {
      render(
        <QueryClientProvider client={client}>
          <MemoryRouter initialEntries={['/lessons/unknown-lesson']}>
            <Routes><Route path="/lessons/:lessonId" element={<LessonPage />} /></Routes>
          </MemoryRouter>
        </QueryClientProvider>,
      )
      expect(await screen.findByText('没有找到这节课。')).toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    } finally {
      client.clear()
    }
  })

  it('reports a loading failure separately from a missing lesson and can retry', async () => {
    const entry = lessonCatalog.find((item) => item.id === 'missing-parentheses')
    if (!entry) throw new Error('漏掉括号课程未注册')
    const load = vi.spyOn(entry, 'load').mockRejectedValueOnce(new Error('加载失败'))
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    try {
      render(
        <QueryClientProvider client={client}>
          <MemoryRouter initialEntries={['/lessons/missing-parentheses']}>
            <Routes><Route path="/lessons/:lessonId" element={<LessonPage />} /></Routes>
          </MemoryRouter>
        </QueryClientProvider>,
      )
      expect(await screen.findByRole('alert')).toHaveTextContent('课程加载失败')
      await userEvent.setup().click(screen.getByRole('button', { name: '重试' }))
      expect(await screen.findByRole('heading', { name: '漏掉括号的计算' })).toBeInTheDocument()
      expect(load).toHaveBeenCalledTimes(2)
    } finally {
      load.mockRestore()
      client.clear()
    }
  })
})
