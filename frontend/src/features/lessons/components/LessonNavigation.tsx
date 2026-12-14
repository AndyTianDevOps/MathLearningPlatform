import { Link } from 'react-router-dom'

export function LessonNavigation() {
  return (
    <nav className="lesson-navigation" aria-label="课程导航">
      <Link to="/grades/3/subjects?subject=numbers">← 返回课程</Link>
      <Link to="/math-lab">去数学实验室 →</Link>
    </nav>
  )
}
