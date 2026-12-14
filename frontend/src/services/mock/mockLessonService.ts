import { lessons } from '@/features/lessons/data/lessons'

export const mockLessonService = {
  async getAll() {
    return lessons
  },
  async getById(id: string) {
    return lessons.find((lesson) => lesson.id === id)
  },
}
