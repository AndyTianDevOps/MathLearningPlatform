import { Link } from 'react-router-dom'

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav className="breadcrumbs" aria-label="当前位置">
      <Link to="/">首页</Link>
      <span>/</span>
      <span aria-current="page">{current}</span>
    </nav>
  )
}
