import { Link } from 'react-router-dom'

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
      <Link to="/">返回首页</Link>
    </div>
  )
}
