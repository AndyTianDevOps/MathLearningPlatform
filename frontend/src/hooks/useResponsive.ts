import { useMediaQuery } from '@mui/material'

export function useResponsive() {
  return { isDesktop: useMediaQuery('(min-width:1024px)') }
}
