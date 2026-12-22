import { Link } from 'react-router-dom'

export function LessonNavigation({ grade, subject }: { grade: number; subject: string }) {
  return (
    <nav className="lesson-navigation" aria-label="课程导航">
      <Link to={`/grades/${grade}/subjects?subject=${encodeURIComponent(subject)}`}>
        ← 返回课程
      </Link>
      <Link to="/math-lab">去数学实验室 →</Link>
    </nav>
  )
}
