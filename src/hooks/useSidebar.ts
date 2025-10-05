import { useAppStore } from '../stores/appStore'

export function useSidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore()
  return { sidebarCollapsed, toggleSidebar }
}
