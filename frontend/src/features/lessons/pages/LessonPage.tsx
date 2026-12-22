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
    data: lesson,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['lesson', lessonId],
    queryFn: () => mockLessonService.getById(lessonId),
  })
  if (isPending) return <LoadingState />
  if (isError || !lesson) return <EmptyState message="没有找到这节课。" />
  return (
    <PageContainer>
      <Breadcrumbs current={lesson.title} />
      <LessonHeader lesson={lesson} />
      <LessonContent lesson={lesson} />
      <LessonNavigation grade={lesson.grade} subject={lesson.subject} />
    </PageContainer>
  )
}
