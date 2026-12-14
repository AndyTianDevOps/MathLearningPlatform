import HomeRounded from '@mui/icons-material/HomeRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import ScienceRounded from '@mui/icons-material/ScienceRounded'
import { Drawer } from '@mui/material'
import { NavLink } from 'react-router-dom'
import { useResponsive } from '@/hooks/useResponsive'
import { useAppStore } from '@/stores/app.store'
import { routes } from '@/app/router/routes'

export function Sidebar() {
  const { isDesktop } = useResponsive()
  const open = useAppStore((state) => state.navigationOpen)
  const setOpen = useAppStore((state) => state.setNavigationOpen)
  const content = (
    <div className="sidebar-inner">
      <NavLink
        to={routes.home}
        className="brand"
        onClick={() => setOpen(false)}
      >
        <span className="brand-mark">数</span>
        <span>
          数学小宇宙<small>一起探索，快乐学习</small>
        </span>
      </NavLink>
      <div className="nav-caption">开始探索</div>
      <nav className="side-nav" aria-label="主导航">
        <NavLink end to={routes.home} onClick={() => setOpen(false)}>
          <HomeRounded /> 学习首页
        </NavLink>
        <NavLink to={routes.grades} onClick={() => setOpen(false)}>
          <SchoolRounded /> 我的课程
        </NavLink>
        <NavLink to={routes.lab} onClick={() => setOpen(false)}>
          <ScienceRounded /> 数学实验室
        </NavLink>
      </nav>
      <div className="sidebar-note">
        <span>✦</span>
        <strong>小小探索家</strong>
        <p>每一次尝试，都是新的发现。</p>
      </div>
    </div>
  )
  return isDesktop ? (
    <aside className="sidebar">{content}</aside>
  ) : (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      slotProps={{ paper: { sx: { width: 252 } } }}
    >
      {content}
    </Drawer>
  )
}
