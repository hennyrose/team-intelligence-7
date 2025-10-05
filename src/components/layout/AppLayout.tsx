import type { PropsWithChildren } from 'react'
import { Sidebar } from './Sidebar'
import { cn } from '../../utils/cn'
import { useSidebar } from '../../contexts/SidebarContext'

export function AppLayout({ children }: PropsWithChildren) {
  const { collapsed } = useSidebar()
  
  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />
      <main className={cn(
        'flex-1 transition-all duration-300 p-4 md:p-8 bg-black',
        collapsed ? 'md:ml-16' : 'md:ml-64'
      )}>
        {children}
      </main>
    </div>
  )
}
