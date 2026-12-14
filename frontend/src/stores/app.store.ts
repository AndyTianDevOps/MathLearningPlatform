import { create } from 'zustand'

interface AppState {
  navigationOpen: boolean
  setNavigationOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  navigationOpen: false,
  setNavigationOpen: (open) => set({ navigationOpen: open }),
}))
