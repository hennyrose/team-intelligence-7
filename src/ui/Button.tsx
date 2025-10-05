import { cn } from '../utils/cn'
import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

export function Button({ className, variant = 'primary', ...rest }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed'
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-teal-500 text-cream-50 hover:bg-teal-500/90 focus-visible:ring-teal-500',
    secondary: 'bg-slate-900/5 text-slate-900 hover:bg-slate-900/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
    outline: 'border border-slate-900/15 text-slate-900 hover:bg-slate-900/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10',
  }

  return <button className={cn(base, variants[variant], className)} {...rest} />
}
