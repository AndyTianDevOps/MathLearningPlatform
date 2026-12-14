import { Link } from 'react-router-dom'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import { PageContainer } from '@/components/common/PageContainer'
import { GradeSelector } from '@/components/navigation/GradeSelector'
import { SubjectGrid } from '@/features/curriculum/components/SubjectGrid'
import { useLearningStore } from '@/stores/learning.store'
import { WelcomeCard } from '../components/WelcomeCard'

export function DashboardPage() {
  const grade = useLearningStore((state) => state.selectedGrade)
  return (
    <PageContainer>
      <WelcomeCard />
      <div className="section-heading">
        <div>
          <span className="eyebrow">选择你的方向</span>
          <h2>探索学习领域</h2>
        </div>
        <GradeSelector />
      </div>
      <SubjectGrid grade={grade} />
      <div className="section-heading lower">
        <div>
          <span className="eyebrow">从这里出发</span>
          <h2>推荐给你</h2>
        </div>
        <Link to="/grades">查看全部课程 →</Link>
      </div>
      <div className="recommend-grid">
        <Link className="lesson-card" to="/lessons/fraction-introduction">
          <div className="mini-fraction" aria-hidden="true"></div>
          <div>
            <span className="lesson-category">数与代数 · 三年级</span>
            <h3>认识分数</h3>
            <p>把一个整体平均分一分</p>
            <span className="lesson-action">
              开始学习 <ArrowForwardRounded fontSize="small" />
            </span>
          </div>
        </Link>
        <Link className="lab-card" to="/math-lab">
          <span className="lab-icon">✳</span>
          <div>
            <span className="lesson-category">数学实验室</span>
            <h3>玩转分数</h3>
            <p>动手试试，发现更多可能。</p>
            <span className="lesson-action">
              进入实验室 <ArrowForwardRounded fontSize="small" />
            </span>
          </div>
        </Link>
      </div>
    </PageContainer>
  )
}
