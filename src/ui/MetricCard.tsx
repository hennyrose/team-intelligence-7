import type { ReactNode } from 'react'
import { cn } from '../utils/cn'
import { Card } from './Card'

export interface MetricCardProps {
  icon: ReactNode
  value: number
  label: string
  trend?: 'up' | 'down' | 'stable'
  trendValue?: number
  className?: string
}

export function MetricCard({ icon, value, label, trend, trendValue, className }: MetricCardProps) {
  return (
    <Card className={cn('flex items-center gap-4', className)}>
      <div className="text-2xl w-15 h-15 flex items-center justify-center bg-teal-500/10 rounded-lg shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-3xl font-bold text-slate-900 dark:text-gray-200 leading-none">{value}</div>
        <div className="text-sm text-slate-500 dark:text-gray-300/70 mt-1">{label}</div>
        {trend && trendValue != null && (
          <div className={cn(
            'text-xs mt-1 flex items-center gap-1',
            trend === 'up' && 'text-teal-500',
            trend === 'down' && 'text-[var(--color-error)]',
            trend === 'stable' && 'text-slate-500',
          )}>
            {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'} {trendValue}% from last week
          </div>
        )}
      </div>
    </Card>
  )
}
