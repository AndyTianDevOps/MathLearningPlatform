import { lessonCatalog } from '@/features/lessons/catalog'
import type { LessonCatalogEntry } from '@/features/lessons/lessonModule'

async function loadEntry(entry: LessonCatalogEntry) {
  const { default: lessonModule } = await entry.load()
  if (lessonModule.lesson.id !== entry.id) {
    throw new Error(`课程目录与模块 ID 不一致：${entry.id}`)
  }
  return lessonModule
}

export const mockLessonService = {
  async getSummaries() {
    return lessonCatalog.map(({ id, title, grade, subject, description }) => ({
      id, title, grade, subject, description,
    }))
  },
  async getAll() {
    const modules = await Promise.all(lessonCatalog.map(loadEntry))
    return modules.map(({ lesson }) => lesson)
  },
  async getById(id: string) {
    const entry = lessonCatalog.find((lesson) => lesson.id === id)
    if (!entry) return undefined
    return (await loadEntry(entry)).lesson
  },
  async getModuleById(id: string) {
    const entry = lessonCatalog.find((lesson) => lesson.id === id)
    if (!entry) return undefined
    return loadEntry(entry)
  },
}
