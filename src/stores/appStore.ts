import { create } from 'zustand'
import type { Notification } from '../types/common'

interface AppState {
  currentPage: string
  sidebarCollapsed: boolean
  chatOpen: boolean
  notifications: Notification[]
  setCurrentPage: (page: string) => void
  toggleSidebar: () => void
  toggleChat: () => void
  addNotification: (notification: Notification) => void
  removeNotification: (id: string) => void
}

export const useAppStore = create<AppState>((set, get) => ({
  currentPage: 'dashboard',
  sidebarCollapsed: false,
  chatOpen: false,
  notifications: [],

  setCurrentPage: (page) => set({ currentPage: page }),
  toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),
  toggleChat: () => set({ chatOpen: !get().chatOpen }),
  addNotification: (notification) => set({ notifications: [...get().notifications, notification] }),
  removeNotification: (id) => set({ notifications: get().notifications.filter((n) => n.id !== id) }),
}))
