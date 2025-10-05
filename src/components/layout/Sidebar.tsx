import { cn } from '../../utils/cn'
import { Link, useLocation } from 'react-router-dom'
import { BarChart3, Brain, Target, Lightbulb, Link as LinkIcon, Menu } from 'lucide-react'
import { useSidebar } from '../../contexts/SidebarContext'

const navItems = [
  { to: '/dashboard', label: 'Панель керування', icon: BarChart3, color: 'text-gray-400' },
  { to: '/knowledge', label: 'База знань', icon: Brain, color: 'text-pink-400' },
  { to: '/skillsmith', label: 'SkillSmith', icon: Target, color: 'text-red-500' },
  { to: '/memory', label: 'Team Memory', icon: Lightbulb, color: 'text-yellow-400' },
  { to: '/integrations', label: 'Інтеграції', icon: LinkIcon, color: 'text-gray-400' },
]

export function Sidebar() {
  const { collapsed, setCollapsed } = useSidebar()
  const location = useLocation()

  return (
        <aside
          className={cn(
            'fixed left-0 top-0 h-screen bg-black border-r border-gray-700 transition-all duration-300 z-20',
            collapsed ? 'w-16' : 'w-64'
          )}
        >
      {/* Header */}
      <div className="h-16 flex items-center px-4 text-white font-semibold text-lg justify-between border-b border-gray-700">
        <Link 
          to="/" 
          className={cn('flex items-center space-x-2 hover:text-gray-300 transition-colors', collapsed && 'sr-only')}
        >
          <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
            <span className="text-black font-bold text-sm">T</span>
          </div>
          <span className="font-semibold">Team Intelligence</span>
        </Link>
        <button
          className="text-gray-400 hover:text-white transition-colors"
          onClick={() => setCollapsed(!collapsed)}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-3 py-4 space-y-2">
        {navItems.map(({ to, label, icon: Icon, color }) => {
          const active = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200',
                active 
                  ? 'bg-purple-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              )}
            >
              <Icon 
                size={18} 
                className={cn(
                  active ? 'text-white' : color || 'text-gray-400'
                )} 
              />
              <span className={cn(collapsed && 'sr-only')}>{label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
