import { useEffect, useState } from 'react'
import { cn } from '../../utils/cn'

export type ToastType = 'info' | 'success' | 'error' | 'warning'

export interface Toast {
  id: string
  message: string
  type: ToastType
}

export function NotificationSystem() {
  const [toasts] = useState<Toast[]>([])

  useEffect(() => {
    // placeholder: can be wired to Zustand later
  }, [])

  if (toasts.length === 0) return null

  return (
    <div className="fixed right-4 bottom-4 space-y-2 z-50">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'rounded-md px-4 py-3 text-sm shadow-md',
            t.type === 'success' && 'bg-teal-500 text-cream-50',
            t.type === 'error' && 'bg-[var(--color-error)] text-white',
            t.type === 'warning' && 'bg-[var(--color-warning)] text-white',
            t.type === 'info' && 'bg-[var(--color-info)] text-white',
          )}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
