import { Link } from 'react-router-dom'
import { useLearningStore } from '@/stores/learning.store'

export function GradeGrid() {
  const setGrade = useLearningStore((state) => state.setSelectedGrade)
  return (
    <div className="grade-grid">
      {['一', '二', '三', '四', '五', '六'].map((name, index) => (
        <Link
          key={name}
          to={`/grades/${index + 1}/subjects`}
          className="grade-card"
          onClick={() => setGrade(index + 1)}
        >
          <span>0{index + 1}</span>
          <strong>{name}年级</strong>
          <small>选择学习领域 →</small>
        </Link>
      ))}
    </div>
  )
}
