export const routes = {
  home: '/',
  grades: '/grades',
  subjects: (grade: number) => `/grades/${grade}/subjects`,
  lesson: (id: string) => `/lessons/${id}`,
  lab: '/math-lab',
}
