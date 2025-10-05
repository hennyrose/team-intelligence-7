import { useAppStore } from '../stores/appStore'
import type { Notification } from '../types/common'

export function useNotifications() {
  const { notifications, addNotification, removeNotification } = useAppStore()

  function notify(message: string, type: Notification['type'] = 'info') {
    const n: Notification = { id: crypto.randomUUID(), message, type, timestamp: new Date() }
    addNotification(n)
    setTimeout(() => removeNotification(n.id), 4000)
  }

  return { notifications, notify, removeNotification }
}
