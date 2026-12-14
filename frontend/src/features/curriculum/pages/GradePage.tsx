import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { PageContainer } from '@/components/common/PageContainer'
import { GradeGrid } from '../components/GradeGrid'

export function GradePage() {
  return (
    <PageContainer>
      <Breadcrumbs current="选择年级" />
      <div className="page-heading">
        <span className="eyebrow">我的课程</span>
        <h1>选择你的年级</h1>
        <p>找到适合自己的学习内容，开始探索吧。</p>
      </div>
      <GradeGrid />
    </PageContainer>
  )
}
