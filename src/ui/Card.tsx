import { cn } from '../utils/cn'
import type { PropsWithChildren, HTMLAttributes } from 'react'

export type CardProps = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & {
    interactive?: boolean
  }
>

export function Card({ className, children, interactive = true, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'bg-cream-100 dark:bg-charcoal-800 border border-brown-600/20 dark:border-gray-400/20 rounded-lg p-5 shadow-sm',
        interactive && 'transition-transform duration-fast hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mb-3', className)} {...rest}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('font-medium text-slate-900 dark:text-gray-200', className)} {...rest}>
      {children}
    </h3>
  )
}

export function CardContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('text-slate-900 dark:text-gray-200', className)} {...rest}>
      {children}
    </div>
  )
}
