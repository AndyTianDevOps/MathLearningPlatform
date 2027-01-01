import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { mockLessonService } from '@/services/mock/mockLessonService'
import { PageContainer } from '@/components/common/PageContainer'
import { LoadingState } from '@/components/common/LoadingState'
import { EmptyState } from '@/components/common/EmptyState'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { LessonHeader } from '../components/LessonHeader'
import { LessonContent } from '../components/LessonContent'
import { LessonNavigation } from '../components/LessonNavigation'

export function LessonPage() {
  const { lessonId = '' } = useParams()
  const {
    data: lessonModule,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['lesson-module', lessonId],
    queryFn: async () => (await mockLessonService.getModuleById(lessonId)) ?? null,
  })
  if (isPending) return <LoadingState />
  if (isError) return (
    <div className="empty-state" role="alert">
      <p>课程加载失败，请检查网络后重试。</p>
      <button type="button" onClick={() => void refetch()}>重试</button>
    </div>
  )
  if (!lessonModule) return <EmptyState message="没有找到这节课。" />
  const { lesson, Visualization } = lessonModule
  return (
    <PageContainer>
      <Breadcrumbs current={lesson.title} />
      <LessonHeader lesson={lesson} />
      <LessonContent lesson={lesson} Visualization={Visualization} />
      <LessonNavigation grade={lesson.grade} subject={lesson.subject} />
    </PageContainer>
  )
}
