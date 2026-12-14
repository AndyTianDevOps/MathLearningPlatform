import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { PageContainer } from '@/components/common/PageContainer'
import { EmptyState } from '@/components/common/EmptyState'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { GradePage } from '@/features/curriculum/pages/GradePage'
import { SubjectPage } from '@/features/curriculum/pages/SubjectPage'
import { LessonPage } from '@/features/lessons/pages/LessonPage'
import { FractionLesson } from '@/features/fractions/components/FractionLesson'

export function MathLabPage() {
  return (
    <PageContainer>
      <Breadcrumbs current="数学实验室" />
      <div className="page-heading">
        <span className="eyebrow">动手 · 发现 · 探索</span>
        <h1>数学实验室</h1>
        <p>从分数开始，动手探索数学的奥秘。</p>
      </div>
      <FractionLesson />
    </PageContainer>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="grades" element={<GradePage />} />
          <Route path="grades/:grade/subjects" element={<SubjectPage />} />
          <Route path="lessons/:lessonId" element={<LessonPage />} />
          <Route path="math-lab" element={<MathLabPage />} />
          <Route
            path="*"
            element={<EmptyState message="没有找到这个页面。" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
