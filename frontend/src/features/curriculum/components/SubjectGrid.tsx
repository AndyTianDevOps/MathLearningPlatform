import { subjects } from '../data/subjects'
import { SubjectCard } from '@/features/dashboard/components/SubjectCard'

export function SubjectGrid({ grade }: { grade: number }) {
  return (
    <div className="subject-grid">
      {subjects.map((subject) => (
        <SubjectCard key={subject.id} subject={subject} grade={grade} />
      ))}
    </div>
  )
}
