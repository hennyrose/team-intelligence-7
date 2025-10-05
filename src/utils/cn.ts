import { clsx } from 'clsx'

export function cn(...inputs: Array<unknown>): string {
  return clsx(inputs)
}
