import { cn } from '../utils/cn'

export interface ProgressBarProps {
  value: number
  className?: string
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className={cn('w-full h-3 bg-slate-900/10 dark:bg-white/10 rounded-full overflow-hidden', className)}>
      <div
        className="h-full bg-teal-500 rounded-full transition-all duration-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
