import MenuRounded from '@mui/icons-material/MenuRounded'
import { IconButton } from '@mui/material'
import { useAppStore } from '@/stores/app.store'

export function Header() {
  const setNavigationOpen = useAppStore((state) => state.setNavigationOpen)
  return (
    <header className="topbar">
      <IconButton
        className="mobile-menu"
        aria-label="打开导航"
        onClick={() => setNavigationOpen(true)}
      >
        <MenuRounded />
      </IconButton>
      <div className="topbar-title">
        数学探索空间 <span>/ 每天进步一点点</span>
      </div>
      <div className="topbar-badge">
        <span>✦</span> 一起发现数学的乐趣
      </div>
    </header>
  )
}
