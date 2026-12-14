import { Link } from 'react-router-dom'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import type { Subject } from '@/types/curriculum.types'
import { useLearningStore } from '@/stores/learning.store'

export function SubjectCard({
  subject,
  grade,
}: {
  subject: Subject
  grade: number
}) {
  const setSubject = useLearningStore((state) => state.setSelectedSubject)
  return (
    <Link
      className={`subject-card ${subject.color}`}
      to={`/grades/${grade}/subjects?subject=${subject.id}`}
      onClick={() => setSubject(subject.id)}
    >
      <span className="subject-icon">{subject.symbol}</span>
      <strong>{subject.title}</strong>
      <span>{subject.description}</span>
      <ArrowForwardRounded className="subject-arrow" fontSize="small" />
    </Link>
  )
}
