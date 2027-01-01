import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { PageContainer } from '@/components/common/PageContainer'
import { EmptyState } from '@/components/common/EmptyState'
import { isGrade } from '@/utils/validation.utils'
import { SubjectGrid } from '../components/SubjectGrid'
import { subjects } from '../data/subjects'
import { lessonCatalog } from '@/features/lessons/catalog'

export function SubjectPage() {
  const grade = Number(useParams().grade)
  const [search] = useSearchParams()
  const subject = subjects.find((item) => item.id === search.get('subject'))
  if (!isGrade(grade)) return <EmptyState message="没有找到这个年级。" />
  const available = lessonCatalog.filter(
    (lesson) =>
      lesson.grade === grade && (!subject || lesson.subject === subject.id),
  )
  return (
    <PageContainer>
      <Breadcrumbs current={`${grade}年级`} />
      <div className="page-heading">
        <span className="eyebrow">我的课程</span>
        <h1>
          {['一', '二', '三', '四', '五', '六'][grade - 1]}年级 · 学习领域
        </h1>
        <p>选择感兴趣的领域，开启新的发现。</p>
      </div>
      <SubjectGrid grade={grade} />
      <div className="section-heading lower">
        <div>
          <span className="eyebrow">学习内容</span>
          <h2>{subject ? subject.title : '推荐课程'}</h2>
        </div>
      </div>
      {available.length ? (
        available.map((lesson) => (
          <Link
            className="simple-lesson"
            key={lesson.id}
            to={`/lessons/${lesson.id}`}
          >
            <span className="subject-icon mint">◔</span>
            <div>
              <strong>{lesson.title}</strong>
              <p>{lesson.description}</p>
            </div>
            <span>开始学习 →</span>
          </Link>
        ))
      ) : (
        <div className="empty-inline">
          这个领域的课程正在准备中，先去数学实验室看看吧。{' '}
          <Link to="/math-lab">前往实验室 →</Link>
        </div>
      )}
    </PageContainer>
  )
}
