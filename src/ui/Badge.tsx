import { cn } from '../utils/cn'
import type { HTMLAttributes } from 'react'

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'default'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ className, variant = 'default', ...rest }: BadgeProps) {
  const variants: Record<BadgeVariant, string> = {
    default: 'bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-white',
    success: 'bg-teal-500 text-cream-50',
    warning: 'bg-[var(--color-warning)] text-white',
    error: 'bg-[var(--color-error)] text-white',
    info: 'bg-[var(--color-info)] text-white',
  }

  return <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', variants[variant], className)} {...rest} />
}
