import { CircularProgress } from '@mui/material'

export function LoadingState() {
  return (
    <div className="empty-state" role="status">
      <CircularProgress size={28} />
      <p>正在加载...</p>
    </div>
  )
}
